import * as SQLite from 'expo-sqlite';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export const Database = {
    async init() {
        try {
            if (dbInstance) return dbInstance;

            dbInstance = await SQLite.openDatabaseAsync('visionsync.db');

            // Create FTBA table
            await dbInstance.execAsync(`
                PRAGMA journal_mode = WAL;
                CREATE TABLE IF NOT EXISTS ftba_logs (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    date TEXT NOT NULL,
                    feel_emotion TEXT,
                    feel_text TEXT,
                    think TEXT,
                    believe TEXT,
                    act TEXT,
                    vibration_score INTEGER
                );
            `);

            // Create Goals table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS goals (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    description TEXT,
                    deadline TEXT,
                    status TEXT DEFAULT 'active', -- active, manifested, archived
                    category TEXT,
                    created_at TEXT,
                    why_text TEXT,
                    confidence INTEGER DEFAULT 50,
                    tags TEXT,
                    image_uri TEXT
                );
            `);

            // Create Journal table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS journal_entries (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    type TEXT NOT NULL, -- gratitude, scripting, free
                    content TEXT NOT NULL,
                    date TEXT NOT NULL,
                    created_at TEXT
                );
            `);

            // Create Vision Board table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS vision_items (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    image_uri TEXT NOT NULL,
                    caption TEXT,
                    created_at TEXT
                );
            `);

            // Create Affirmations table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS affirmations (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    text TEXT NOT NULL,
                    category TEXT, -- Money, Health, Confidence, Custom
                    audio_uri TEXT,
                    is_custom INTEGER DEFAULT 0,
                    created_at TEXT
                );
            `);

            // Create Practices table (55x5, 369)
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS practices (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    type TEXT NOT NULL, -- 55x5, 369
                    affirmation TEXT NOT NULL,
                    start_date TEXT,
                    status TEXT DEFAULT 'active', -- active, completed
                    progress TEXT -- JSON string for tracking logs/days
                );
            `);

            // Create Audio Lab table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS audio_recordings (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    uri TEXT NOT NULL,
                    duration INTEGER, -- seconds
                    created_at TEXT
                );
            `);

            // Create Inspired Actions table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS actions (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    status TEXT DEFAULT 'pending', -- pending, completed
                    created_at TEXT
                );
            `);

            // Create Focus Wheels table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS focus_wheels (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    negative_thought TEXT NOT NULL,
                    positive_goal TEXT,
                    statements TEXT, -- JSON array of 12 strings
                    created_at TEXT
                );
            `);

            // Create Magic Checks table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS magic_checks (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    payee TEXT NOT NULL,
                    amount TEXT NOT NULL,
                    memo TEXT,
                    date TEXT NOT NULL,
                    created_at TEXT
                );
            `);

            // Create Confidence Entries table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS confidence_entries (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    content TEXT NOT NULL,
                    prompt TEXT NOT NULL,
                    date TEXT NOT NULL,
                    created_at TEXT
                );
            `);

            // Create Purpose Statement table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS purpose_statement (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    why_text TEXT,
                    pain_text TEXT,
                    updated_at TEXT
                );
            `);

            // Create Purpose Statement table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS purpose_statement (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    why_text TEXT,
                    pain_text TEXT,
                    updated_at TEXT
                );
            `);

            // Migration: Attempt to add columns if they don't exist
            try {
                await dbInstance.execAsync('ALTER TABLE goals ADD COLUMN why_text TEXT;');
            } catch (e) {}
            try {
                await dbInstance.execAsync(
                    'ALTER TABLE goals ADD COLUMN confidence INTEGER DEFAULT 50;',
                );
            } catch (e) {}
            try {
                await dbInstance.execAsync('ALTER TABLE goals ADD COLUMN tags TEXT;');
            } catch (e) {}
            try {
                await dbInstance.execAsync('ALTER TABLE goals ADD COLUMN image_uri TEXT;');
            } catch (e) {}
            try {
                await dbInstance.execAsync('ALTER TABLE goals ADD COLUMN milestones TEXT;');
            } catch (e) {} // JSON array
            try {
                await dbInstance.execAsync('ALTER TABLE goals ADD COLUMN reality_check TEXT;');
            } catch (e) {} // JSON object { clear: bool, emotional: bool, action: bool }

            // Vision Board Migrations
            try {
                await dbInstance.execAsync('ALTER TABLE vision_items ADD COLUMN emotion TEXT;');
            } catch (e) {}

            // Actions Migrations
            try {
                await dbInstance.execAsync('ALTER TABLE actions ADD COLUMN goal_id INTEGER;');
            } catch (e) {}

            // Goal Specific Migrations
            try {
                await dbInstance.execAsync('ALTER TABLE goals ADD COLUMN ftba_alignment TEXT;');
            } catch (e) {} // JSON { feel, think, believe, act }
            try {
                await dbInstance.execAsync(
                    'ALTER TABLE journal_entries ADD COLUMN goal_id INTEGER;',
                );
            } catch (e) {}
            try {
                await dbInstance.execAsync('ALTER TABLE vision_items ADD COLUMN goal_id INTEGER;');
            } catch (e) {}

            // Gratitude Table
            await dbInstance.execAsync(`
                CREATE TABLE IF NOT EXISTS gratitude_entries (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    text TEXT,
                    evidence TEXT,
                    is_small_win INTEGER DEFAULT 0,
                    created_at TEXT
                );
            `);

            // FTBA Migrations
            try {
                await dbInstance.execAsync(
                    'ALTER TABLE ftba_logs ADD COLUMN mood_intensity INTEGER DEFAULT 5;',
                );
            } catch (e) {}
            try {
                await dbInstance.execAsync(
                    'ALTER TABLE ftba_logs ADD COLUMN is_helpful INTEGER DEFAULT 0;',
                );
            } catch (e) {}

            console.log('Database initialized successfully');
            return dbInstance;
        } catch (error) {
            console.error('Database initialization failed:', error);
            throw error;
        }
    },

    async getDB() {
        if (!dbInstance) {
            return await this.init();
        }
        return dbInstance;
    },

    // --- Purpose Methods ---
    async setPurpose(data: { why_text: string; pain_text: string }) {
        try {
            const db = await this.getDB();
            const now = new Date().toISOString();

            // Check if exists
            const existing = await db.getFirstAsync('SELECT * FROM purpose_statement LIMIT 1');

            if (existing) {
                await db.runAsync(
                    'UPDATE purpose_statement SET why_text = ?, pain_text = ?, updated_at = ? WHERE id = ?',
                    data.why_text,
                    data.pain_text,
                    now,
                    (existing as any).id,
                );
            } else {
                await db.runAsync(
                    'INSERT INTO purpose_statement (why_text, pain_text, updated_at) VALUES (?, ?, ?)',
                    data.why_text,
                    data.pain_text,
                    now,
                );
            }
            return true;
        } catch (error) {
            console.error('Failed to set purpose:', error);
            throw error;
        }
    },

    async getPurpose() {
        try {
            const db = await this.getDB();
            return await db.getFirstAsync<{ why_text: string; pain_text: string }>(
                'SELECT * FROM purpose_statement LIMIT 1',
            );
        } catch (error) {
            console.error('Failed to get purpose:', error);
            return null;
        }
    },

    // --- Confidence Methods ---
    async addConfidenceEntry(entry: { content: string; prompt: string }) {
        try {
            const db = await this.getDB();
            const now = new Date();
            const dateStr = now.toISOString().split('T')[0]; // YYYY-MM-DD
            const createdAt = now.toISOString();

            const result = await db.runAsync(
                'INSERT INTO confidence_entries (content, prompt, date, created_at) VALUES (?, ?, ?, ?)',
                entry.content,
                entry.prompt,
                dateStr,
                createdAt,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add confidence entry:', error);
            throw error;
        }
    },

    async getConfidenceStreak() {
        try {
            const db = await this.getDB();
            // Get distinct dates ordered by date descending
            const result = await db.getAllAsync<{ date: string }>(`
                SELECT DISTINCT date FROM confidence_entries ORDER BY date DESC
            `);

            if (result.length === 0) return 0;

            const dates = result.map((r) => r.date);
            const today = new Date().toISOString().split('T')[0];

            let streak = 0;
            let currentCheckDate = new Date(today);

            // Check if today is present
            if (!dates.includes(today)) {
                // If not today, verify yesterday to keep streak alive
                currentCheckDate.setDate(currentCheckDate.getDate() - 1);
                const yesterStr = currentCheckDate.toISOString().split('T')[0];
                if (!dates.includes(yesterStr)) {
                    return 0;
                }
            }

            // Reset loop to count
            currentCheckDate = new Date(today);
            if (!dates.includes(today)) {
                currentCheckDate.setDate(currentCheckDate.getDate() - 1);
            }

            while (true) {
                const dateStr = currentCheckDate.toISOString().split('T')[0];
                if (dates.includes(dateStr)) {
                    streak++;
                    currentCheckDate.setDate(currentCheckDate.getDate() - 1);
                } else {
                    break;
                }
            }

            return streak;
        } catch (error) {
            console.error('Failed to get streak:', error);
            return 0;
        }
    },

    async getTodaysConfidenceEntry() {
        try {
            const db = await this.getDB();
            const today = new Date().toISOString().split('T')[0];
            const result = await db.getFirstAsync<{ id: number; content: string; prompt: string }>(
                'SELECT * FROM confidence_entries WHERE date = ? ORDER BY id DESC LIMIT 1',
                today,
            );
            return result;
        } catch (error) {
            console.error('Failed to get todays entry:', error);
            throw error;
        }
    },

    // --- Vision Board Methods ---
    async addVisionItem(
        item: { image_uri: string; caption: string; emotion?: string },
        goal_id?: number,
    ) {
        try {
            const db = await this.getDB();
            const date = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO vision_items (image_uri, caption, emotion, created_at, goal_id) VALUES (?, ?, ?, ?, ?)',
                item.image_uri,
                item.caption,
                item.emotion || '',
                date,
                goal_id || null,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add vision item:', error);
            throw error;
        }
    },

    async getVisionItems(goal_id?: number) {
        try {
            const db = await this.getDB();
            if (goal_id) {
                return await db.getAllAsync(
                    'SELECT * FROM vision_items WHERE goal_id = ? ORDER BY created_at DESC',
                    goal_id,
                );
            }
            return await db.getAllAsync('SELECT * FROM vision_items ORDER BY created_at DESC');
        } catch (error) {
            console.error('Failed to get vision items:', error);
            return [];
        }
    },

    async deleteVisionItem(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM vision_items WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete vision item:', error);
            throw error;
        }
    },

    // --- Affirmation Methods ---
    async addAffirmation(item: {
        text: string;
        category: string;
        audio_uri?: string;
        is_custom?: number;
    }) {
        try {
            const db = await this.getDB();
            const date = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO affirmations (text, category, audio_uri, is_custom, created_at) VALUES (?, ?, ?, ?, ?)',
                item.text,
                item.category,
                item.audio_uri || '',
                item.is_custom || 0,
                date,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add affirmation:', error);
            throw error;
        }
    },

    async getAffirmations(category?: string) {
        try {
            const db = await this.getDB();
            if (category && category !== 'All') {
                return await db.getAllAsync(
                    'SELECT * FROM affirmations WHERE category = ? ORDER BY created_at DESC',
                    category,
                );
            }
            return await db.getAllAsync('SELECT * FROM affirmations ORDER BY created_at DESC');
        } catch (error) {
            console.error('Failed to get affirmations:', error);
            return [];
        }
    },

    async deleteAffirmation(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM affirmations WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete affirmation:', error);
            throw error;
        }
    },

    // --- Practice Methods ---
    async addPractice(practice: { type: '55x5' | '369'; affirmation: string }) {
        try {
            const db = await this.getDB();
            const start_date = new Date().toISOString();
            const initialProgress =
                practice.type === '55x5'
                    ? JSON.stringify({ day: 1, logs: [] }) // logs: dates completed
                    : JSON.stringify({ last_date: null, stage: 0 }); // stage: 0=morn, 1=aft, 2=night

            const result = await db.runAsync(
                'INSERT INTO practices (type, affirmation, start_date, status, progress) VALUES (?, ?, ?, ?, ?)',
                practice.type,
                practice.affirmation,
                start_date,
                'active',
                initialProgress,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add practice:', error);
            throw error;
        }
    },

    async getPractices(status: string = 'active') {
        try {
            const db = await this.getDB();
            return await db.getAllAsync(
                'SELECT * FROM practices WHERE status = ? ORDER BY start_date DESC',
                status,
            );
        } catch (error) {
            console.error('Failed to get practices:', error);
            return [];
        }
    },

    async updatePracticeProgress(id: number, progress: string, status: string = 'active') {
        try {
            const db = await this.getDB();
            await db.runAsync(
                'UPDATE practices SET progress = ?, status = ? WHERE id = ?',
                progress,
                status,
                id,
            );
            return true;
        } catch (error) {
            console.error('Failed to update practice:', error);
            throw error;
        }
    },

    async deletePractice(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM practices WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete practice:', error);
            throw error;
        }
    },

    // --- Audio Lab Methods ---
    async addAudioRecording(recording: { title: string; uri: string; duration: number }) {
        try {
            const db = await this.getDB();
            const date = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO audio_recordings (title, uri, duration, created_at) VALUES (?, ?, ?, ?)',
                recording.title,
                recording.uri,
                recording.duration,
                date,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add recording:', error);
            throw error;
        }
    },

    async getAudioRecordings() {
        try {
            const db = await this.getDB();
            return await db.getAllAsync('SELECT * FROM audio_recordings ORDER BY created_at DESC');
        } catch (error) {
            console.error('Failed to get recordings:', error);
            return [];
        }
    },

    async deleteAudioRecording(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM audio_recordings WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete recording:', error);
            throw error;
        }
    },

    // --- Inspired Action Methods ---
    async addAction(title: string, goal_id?: number) {
        try {
            const db = await this.getDB();
            const date = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO actions (title, goal_id, created_at) VALUES (?, ?, ?)',
                title,
                goal_id || null,
                date,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add action:', error);
            throw error;
        }
    },

    async getActions(goal_id?: number) {
        try {
            const db = await this.getDB();
            if (goal_id) {
                return await db.getAllAsync(
                    'SELECT * FROM actions WHERE goal_id = ? ORDER BY created_at DESC',
                    goal_id,
                );
            }
            return await db.getAllAsync('SELECT * FROM actions ORDER BY created_at DESC');
        } catch (error) {
            console.error('Failed to get actions:', error);
            return [];
        }
    },

    async toggleAction(id: number, currentStatus: string) {
        try {
            const db = await this.getDB();
            const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
            await db.runAsync('UPDATE actions SET status = ? WHERE id = ?', newStatus, id);
            return newStatus;
        } catch (error) {
            console.error('Failed to toggle action:', error);
            throw error;
        }
    },

    async deleteAction(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM actions WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete action:', error);
            throw error;
        }
    },

    // --- Focus Wheel Methods ---
    async addFocusWheel(wheel: {
        negative_thought: string;
        positive_goal: string;
        statements: string[];
    }) {
        try {
            const db = await this.getDB();
            const date = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO focus_wheels (negative_thought, positive_goal, statements, created_at) VALUES (?, ?, ?, ?)',
                wheel.negative_thought,
                wheel.positive_goal,
                JSON.stringify(wheel.statements),
                date,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add focus wheel:', error);
            throw error;
        }
    },

    async getFocusWheels() {
        try {
            const db = await this.getDB();
            return await db.getAllAsync('SELECT * FROM focus_wheels ORDER BY created_at DESC');
        } catch (error) {
            console.error('Failed to get focus wheels:', error);
            return [];
        }
    },

    async deleteFocusWheel(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM focus_wheels WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete focus wheel:', error);
            throw error;
        }
    },

    // --- Magic Check Methods ---
    async addMagicCheck(check: { payee: string; amount: string; memo: string; date: string }) {
        try {
            const db = await this.getDB();
            const createdAt = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO magic_checks (payee, amount, memo, date, created_at) VALUES (?, ?, ?, ?, ?)',
                check.payee,
                check.amount,
                check.memo || '',
                check.date,
                createdAt,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add magic check:', error);
            throw error;
        }
    },

    async getMagicChecks() {
        try {
            const db = await this.getDB();
            return await db.getAllAsync('SELECT * FROM magic_checks ORDER BY created_at DESC');
        } catch (error) {
            console.error('Failed to get magic checks:', error);
            return [];
        }
    },

    async deleteMagicCheck(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM magic_checks WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete magic check:', error);
            throw error;
        }
    },

    // --- Journal Methods ---
    async addJournalEntry(entry: {
        type: 'gratitude' | 'scripting' | 'free';
        content: string;
        goal_id?: number;
    }) {
        try {
            const db = await this.getDB();
            const date = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO journal_entries (type, content, date, created_at, goal_id) VALUES (?, ?, ?, ?, ?)',
                entry.type,
                entry.content,
                date,
                date,
                entry.goal_id || null,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add journal entry:', error);
            throw error;
        }
    },

    async getJournalEntries(type?: 'gratitude' | 'scripting' | 'free', goal_id?: number) {
        try {
            const db = await this.getDB();
            if (goal_id) {
                return await db.getAllAsync(
                    'SELECT * FROM journal_entries WHERE goal_id = ? ORDER BY date DESC',
                    goal_id,
                );
            }
            if (type) {
                // Defensive check + string cast
                return await db.getAllAsync(
                    'SELECT * FROM journal_entries WHERE type = ? ORDER BY date DESC',
                    String(type),
                );
            }
            return await db.getAllAsync('SELECT * FROM journal_entries ORDER BY date DESC');
        } catch (error) {
            console.error('Failed to get journal entries:', error);
            return [];
        }
    },

    // --- Gratitude Methods ---
    async addGratitude(entry: { text: string; evidence?: string; is_small_win?: boolean }) {
        try {
            const db = await this.getDB();
            const created_at = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO gratitude_entries (text, evidence, is_small_win, created_at) VALUES (?, ?, ?, ?)',
                entry.text,
                entry.evidence || '',
                entry.is_small_win ? 1 : 0,
                created_at,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add gratitude:', error);
            throw error;
        }
    },

    async getGratitude() {
        try {
            const db = await this.getDB();
            return await db.getAllAsync('SELECT * FROM gratitude_entries ORDER BY created_at DESC');
        } catch (error) {
            console.error('Failed to get gratitude:', error);
            return [];
        }
    },

    // --- FTBA Methods ---
    async addEntry(entry: {
        feel_emotion: string;
        feel_text: string;
        think: string;
        believe: string;
        act: string;
        vibration_score?: number;
        mood_intensity?: number;
        is_helpful?: number;
    }) {
        try {
            const db = await this.getDB();
            const date = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO ftba_logs (date, feel_emotion, feel_text, think, believe, act, vibration_score, mood_intensity, is_helpful) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                date,
                entry.feel_emotion || '',
                entry.feel_text || '',
                entry.think || '',
                entry.believe || '',
                entry.act || '',
                entry.vibration_score || 0,
                entry.mood_intensity || 5,
                entry.is_helpful !== undefined ? entry.is_helpful : 0,
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add entry:', error);
            throw error;
        }
    },

    async getHistory() {
        try {
            const db = await this.getDB();
            return await db.getAllAsync('SELECT * FROM ftba_logs ORDER BY date DESC');
        } catch (error) {
            console.error('Failed to get history:', error);
            return [];
        }
    },

    async getEntryById(id: number) {
        try {
            const db = await this.getDB();
            return await db.getFirstAsync('SELECT * FROM ftba_logs WHERE id = ?', id);
        } catch (error) {
            console.error('Failed to get entry:', error);
            return null;
        }
    },

    async updateEntry(
        id: number,
        entry: {
            feel_emotion: string;
            feel_text: string;
            think: string;
            believe: string;
            act: string;
        },
    ) {
        try {
            const db = await this.getDB();
            await db.runAsync(
                'UPDATE ftba_logs SET feel_emotion = ?, feel_text = ?, think = ?, believe = ?, act = ? WHERE id = ?',
                entry.feel_emotion,
                entry.feel_text,
                entry.think,
                entry.believe,
                entry.act,
                id,
            );
            return true;
        } catch (error) {
            console.error('Failed to update entry:', error);
            throw error;
        }
    },

    async deleteEntry(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM ftba_logs WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete entry:', error);
            throw error;
        }
    },

    // --- Goal Methods ---
    async addGoal(goal: {
        title: string;
        description: string;
        deadline: string;
        category: string;
        why_text?: string;
        confidence?: number;
        tags?: string;
        image_uri?: string;
        milestones?: any[];
        reality_check?: any;
    }) {
        try {
            const db = await this.getDB();
            const created_at = new Date().toISOString();
            const result = await db.runAsync(
                'INSERT INTO goals (title, description, deadline, category, created_at, status, why_text, confidence, tags, image_uri, milestones, reality_check) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                goal.title,
                goal.description || '',
                goal.deadline,
                goal.category,
                created_at,
                'active',
                goal.why_text || '',
                goal.confidence || 50,
                goal.tags || '',
                goal.image_uri || '',
                JSON.stringify(goal.milestones || []),
                JSON.stringify(
                    goal.reality_check || { clear: false, emotional: false, action: false },
                ),
            );
            return result.lastInsertRowId;
        } catch (error) {
            console.error('Failed to add goal:', error);
            throw error;
        }
    },

    async getGoals(status: string = 'active') {
        try {
            const db = await this.getDB();
            // Basic filtering by status
            return await db.getAllAsync(
                'SELECT * FROM goals WHERE status = ? ORDER BY created_at DESC',
                status,
            );
        } catch (error) {
            console.error('Failed to get goals:', error);
            return [];
        }
    },

    async updateGoalStatus(id: number, status: 'active' | 'manifested' | 'archived') {
        try {
            const db = await this.getDB();
            await db.runAsync('UPDATE goals SET status = ? WHERE id = ?', status, id);
            return true;
        } catch (error) {
            console.error('Failed to update goal status:', error);
            throw error;
        }
    },

    async getGoalById(id: number) {
        try {
            const db = await this.getDB();
            return await db.getFirstAsync('SELECT * FROM goals WHERE id = ?', id);
        } catch (error) {
            console.error('Failed to get goal:', error);
            return null;
        }
    },

    async updateGoal(
        id: number,
        goal: {
            title: string;
            description: string;
            deadline: string;
            category: string;
            why_text?: string;
            confidence?: number;
            tags?: string;
            image_uri?: string;
            milestones?: any[];
            reality_check?: any;
            ftba_alignment?: any;
        },
    ) {
        try {
            const db = await this.getDB();
            await db.runAsync(
                'UPDATE goals SET title = ?, description = ?, deadline = ?, category = ?, why_text = ?, confidence = ?, tags = ?, image_uri = ?, milestones = ?, reality_check = ?, ftba_alignment = ? WHERE id = ?',
                goal.title,
                goal.description || '',
                goal.deadline,
                goal.category,
                goal.why_text || '',
                goal.confidence || 50,
                goal.tags || '',
                goal.image_uri || '',
                JSON.stringify(goal.milestones || []),
                JSON.stringify(
                    goal.reality_check || { clear: false, emotional: false, action: false },
                ),
                JSON.stringify(
                    goal.ftba_alignment || { feel: '', think: '', believe: '', act: '' },
                ),
                id,
            );
            return true;
        } catch (error) {
            console.error('Failed to update goal:', error);
            throw error;
        }
    },

    async deleteGoal(id: number) {
        try {
            const db = await this.getDB();
            await db.runAsync('DELETE FROM goals WHERE id = ?', id);
            return true;
        } catch (error) {
            console.error('Failed to delete goal:', error);
            throw error;
        }
    },
};

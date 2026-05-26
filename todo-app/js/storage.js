const TodoStorage = {
    STORAGE_KEY: 'todoList',

    load() {
        try {
            return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
        } catch (e) {
            console.error('TodoStorage load error:', e);
            return [];
        }
    },

    save(list) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
            return true;
        } catch (e) {
            console.error('TodoStorage save error:', e);
            return false;
        }
    },

    addItem({ title, category = 'other', priority = 'medium', dueDate = null }) {
        const list = this.load();
        const item = {
            id: Date.now().toString(),
            title: title.trim(),
            completed: false,
            category,
            priority,
            dueDate,
            createdAt: new Date().toISOString(),
            completedAt: null,
        };
        list.unshift(item);
        this.save(list);
        return item;
    },

    updateItem(id, fields) {
        const list = this.load();
        const idx = list.findIndex(i => i.id === id);
        if (idx === -1) return false;
        Object.assign(list[idx], fields);
        this.save(list);
        return true;
    },

    deleteItem(id) {
        const list = this.load();
        const idx = list.findIndex(i => i.id === id);
        if (idx === -1) return false;
        list.splice(idx, 1);
        this.save(list);
        return true;
    },

    toggleComplete(id) {
        const list = this.load();
        const item = list.find(i => i.id === id);
        if (!item) return false;
        item.completed = !item.completed;
        item.completedAt = item.completed ? new Date().toISOString() : null;
        this.save(list);
        return item.completed;
    },

    getStats() {
        const list = this.load();
        const completed = list.filter(i => i.completed).length;
        return {
            total: list.length,
            completed,
            active: list.length - completed,
        };
    },

    getFilteredList(filter = 'all', category = 'all') {
        let list = this.load();
        if (filter === 'active')    list = list.filter(i => !i.completed);
        if (filter === 'completed') list = list.filter(i => i.completed);
        if (category !== 'all')     list = list.filter(i => i.category === category);
        return list;
    },
};

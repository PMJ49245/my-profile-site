class TodoApp {
    constructor() {
        this.currentFilter   = 'all';
        this.currentCategory = 'all';
        this.editingId       = null;
        this.init();
    }

    init() {
        this.cacheElements();
        this.bindEvents();
        this.render();
    }

    cacheElements() {
        this.todoForm       = document.getElementById('todoForm');
        this.titleInput     = document.getElementById('titleInput');
        this.categorySelect = document.getElementById('categorySelect');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.dueDateInput   = document.getElementById('dueDateInput');

        this.totalCount     = document.getElementById('totalCount');
        this.completedCount = document.getElementById('completedCount');
        this.activeCount    = document.getElementById('activeCount');

        this.todoListContainer = document.getElementById('todoListContainer');
        this.emptyState        = document.getElementById('emptyState');

        this.statusFilterBtns   = document.querySelectorAll('.status-filter-btn');
        this.categoryFilterBtns = document.querySelectorAll('.category-filter-btn');

        this.editModal          = document.getElementById('editModal');
        this.editForm           = document.getElementById('editForm');
        this.editTitleInput     = document.getElementById('editTitleInput');
        this.editCategorySelect = document.getElementById('editCategorySelect');
        this.editPrioritySelect = document.getElementById('editPrioritySelect');
        this.editDueDateInput   = document.getElementById('editDueDateInput');
        this.cancelEditBtn      = document.getElementById('cancelEdit');
    }

    bindEvents() {
        this.todoForm.addEventListener('submit', (e) => this.handleAdd(e));

        this.statusFilterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleStatusFilter(e));
        });
        this.categoryFilterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCategoryFilter(e));
        });

        this.editForm.addEventListener('submit', (e) => this.handleEditSubmit(e));
        this.cancelEditBtn.addEventListener('click', () => this.closeEditModal());
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) this.closeEditModal();
        });
    }

    handleAdd(e) {
        e.preventDefault();
        const title = this.titleInput.value.trim();
        if (!title) return;
        TodoStorage.addItem({
            title,
            category: this.categorySelect.value,
            priority: this.prioritySelect.value,
            dueDate:  this.dueDateInput.value || null,
        });
        this.titleInput.value   = '';
        this.dueDateInput.value = '';
        this.render();
    }

    handleStatusFilter(e) {
        this.currentFilter = e.currentTarget.dataset.filter;
        this.statusFilterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === this.currentFilter);
        });
        this.render();
    }

    handleCategoryFilter(e) {
        this.currentCategory = e.currentTarget.dataset.category;
        this.categoryFilterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === this.currentCategory);
        });
        this.render();
    }

    handleToggle(id) {
        TodoStorage.toggleComplete(id);
        this.render();
    }

    handleDelete(id) {
        if (!confirm('정말 삭제할까요?')) return;
        TodoStorage.deleteItem(id);
        this.render();
    }

    openEditModal(id) {
        const list = TodoStorage.load();
        const item = list.find(i => i.id === id);
        if (!item) return;
        this.editingId = id;
        this.editTitleInput.value          = item.title;
        this.editCategorySelect.value      = item.category;
        this.editPrioritySelect.value      = item.priority;
        this.editDueDateInput.value        = item.dueDate || '';
        this.editModal.classList.remove('hidden');
        this.editModal.classList.add('flex');
        this.editTitleInput.focus();
    }

    closeEditModal() {
        this.editingId = null;
        this.editModal.classList.add('hidden');
        this.editModal.classList.remove('flex');
    }

    handleEditSubmit(e) {
        e.preventDefault();
        const title = this.editTitleInput.value.trim();
        if (!title) return;
        TodoStorage.updateItem(this.editingId, {
            title,
            category: this.editCategorySelect.value,
            priority: this.editPrioritySelect.value,
            dueDate:  this.editDueDateInput.value || null,
        });
        this.closeEditModal();
        this.render();
    }

    render() {
        this.updateStats();
        const list = TodoStorage.getFilteredList(this.currentFilter, this.currentCategory);
        if (list.length === 0) {
            this.emptyState.classList.remove('hidden');
            this.todoListContainer.innerHTML = '';
        } else {
            this.emptyState.classList.add('hidden');
            this.todoListContainer.innerHTML = list.map(item => this.createTodoItemHTML(item)).join('');
        }
    }

    updateStats() {
        const stats = TodoStorage.getStats();
        this.totalCount.textContent     = stats.total;
        this.completedCount.textContent = stats.completed;
        this.activeCount.textContent    = stats.active;
    }

    calcDday(dueDate) {
        if (!dueDate) return null;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due  = new Date(dueDate);
        const diff = Math.round((due - today) / 86400000);
        if (diff > 0)  return { label: `D-${diff}`,   cls: diff <= 3 ? 'dday-urgent' : 'dday-safe' };
        if (diff === 0) return { label: 'D-Day',       cls: 'dday-today' };
        return             { label: `D+${-diff}`,  cls: 'dday-over' };
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    createTodoItemHTML(item) {
        const CATEGORY_LABEL = { work: '업무', personal: '개인', study: '공부', other: '기타' };
        const PRIORITY_LABEL = { high: '높음', medium: '보통', low: '낮음' };

        const dday    = this.calcDday(item.dueDate);
        const ddayHTML = dday
            ? `<span class="dday-badge ${dday.cls}">${dday.label}</span>`
            : '';
        const dueDateDisplay = item.dueDate
            ? `<span class="text-xs text-gray-400 mr-1">${item.dueDate}</span>`
            : '';

        const titleClass = item.completed ? 'line-through text-gray-400' : 'text-gray-800 font-medium';
        const safeTitle  = this.escapeHtml(item.title);

        return `
        <div class="todo-item${item.completed ? ' completed' : ''}">
            <div class="flex items-start gap-3">
                <button
                    class="check-btn mt-0.5 w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center
                           ${item.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 hover:border-blue-400'}"
                    onclick="app.handleToggle('${item.id}')"
                    aria-label="완료 토글"
                >
                    ${item.completed ? '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>' : ''}
                </button>
                <div class="flex-1 min-w-0">
                    <p class="${titleClass} text-sm leading-snug">${safeTitle}</p>
                    <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span class="category-chip cat-${item.category}">${CATEGORY_LABEL[item.category]}</span>
                        <span class="priority-badge pri-${item.priority}">${PRIORITY_LABEL[item.priority]}</span>
                        ${dueDateDisplay}
                        ${ddayHTML}
                    </div>
                </div>
                <div class="flex gap-1.5 flex-shrink-0">
                    <button class="edit-btn px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-lg"
                            onclick="app.openEditModal('${item.id}')">수정</button>
                    <button class="delete-btn px-3 py-1 text-xs bg-red-100 text-red-600 rounded-lg"
                            onclick="app.handleDelete('${item.id}')">삭제</button>
                </div>
            </div>
        </div>`;
    }
}

let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new TodoApp();
});

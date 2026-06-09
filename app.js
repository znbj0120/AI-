/**
 * 核心交互逻辑一：底部导航栏切换模块
 */
function switchTab(pageId, element) {
    // 1. 隐藏所有界面模块
    document.querySelectorAll('.page-view').forEach(page => {
        page.classList.remove('active');
    });
    
    // 2. 将所有底部导航栏按钮置为未激活状态
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 3. 显示当前点击对应的界面模块，并高亮导航按钮
    document.getElementById(pageId).classList.add('active');
    element.classList.add('active');
}

/**
 * 核心交互逻辑二：任务中心的状态按钮筛选过滤机制
 * 全部(all) | 待认领(unclaimed) | 进行中(progress) | 已完成(completed)
 */
function filterTasks(status, element) {
    // 1. 切换顶部四个微标按钮的激活高亮状态（选中变成蓝色，未选中恢复白/透明）
    const tabButtons = element.parentElement.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');

    // 2. 获取所有的任务卡片
    const taskCards = document.querySelectorAll('.task-card');

    // 3. 遍历卡片，根据状态决定显示还是隐藏
    taskCards.forEach(card => {
        const cardStatus = card.getAttribute('data-status');
        
        if (status === 'all') {
            // 如果点击的是“全部”，则三个任务全部显示
            card.style.display = 'block';
        } else {
            // 如果点击的是对应状态，只显示匹配的那一条，其他的隐藏
            if (cardStatus === status) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}
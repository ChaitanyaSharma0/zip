// Setup Top Bar
const topBar = document.createElement('div');
topBar.id = 'custom-top-bar';
topBar.innerHTML = `
    <div class="top-bar-left">
        <div class="top-logo-stub">H</div>
        <span id="page-title-display">${document.title || 'Window'}</span>
    </div>
    <div class="window-controls">
        <span>_</span>
        <span>&#10064;</span>
        <span>&#10005;</span>
    </div>
`;

// Setup Bottom Bar
const bottomBar = document.createElement('div');
bottomBar.id = 'custom-bottom-bar';
const iconUrl = chrome.runtime.getURL("globe-icon.png");
bottomBar.innerHTML = `
    <div class="bottom-bar-left">
        <img src="${iconUrl}" style="height: 24px; width: 24px; vertical-align: middle;">
    </div>
    <div class="bottom-bar-right">
        <div class="sys-tray-item" title="Battery">
            <div class="battery-icon"><div class="battery-level" id="battery-fill"></div></div>
        </div>
        <div class="sys-tray-item" title="Volume">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
        </div>
        <div class="sys-tray-item" style="font-weight: 700; font-size: 13px; margin: 0 4px; color: #111;">
            <span>ENG</span>
        </div>
        <div class="sys-tray-item time-container">
            <span id="sys-time">00:00</span>
            <span id="sys-date">00-00-0000</span>
        </div>
        <div class="sys-tray-item power-btn" title="Power">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path><line x1="12" y1="2" x2="12" y2="12"></line></svg>
        </div>
    </div>
`;

document.body.appendChild(topBar);
document.body.appendChild(bottomBar);

const updateTime = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    const dateStr = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()}`;
    document.getElementById('sys-time').textContent = timeStr;
    document.getElementById('sys-date').textContent = dateStr;
};
setInterval(updateTime, 1000);
updateTime();

if (navigator.getBattery) {
    navigator.getBattery().then(battery => {
        const updateBattery = () => {
            const level = battery.level * 100;
            document.getElementById('battery-fill').style.width = `${level}%`;
        };
        updateBattery();
        battery.addEventListener('levelchange', updateBattery);
    });
}

// Watch title changes
new MutationObserver(() => {
    document.getElementById('page-title-display').textContent = document.title || 'Window';
}).observe(document.querySelector('title') || document.head, { subtree: true, characterData: true, childList: true });


chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'toggle_fullscreen') {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error("Error attempting to enable fullscreen:", err);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    } else if (request.action === 'toggle_bars') {
        topBar.classList.toggle('active');
        bottomBar.classList.toggle('active');
    }
});
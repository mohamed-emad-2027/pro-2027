// ============== 10. الباركود الذكي القابل للمسح الفعلي بالكاميرا ==============
function renderRealQRCode() {
    const container = document.getElementById('qrcode');
    if (!container) return;

    const summaryPdfUrl = 'https://mohamed-emad-2027.github.io/pro-2027/Summary.pdf';

    const qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&ecc=M&color=0f2942&bgcolor=ffffff&data=' + encodeURIComponent(summaryPdfUrl);

    const img = document.createElement('img');
    img.src = qrApiUrl;
    img.alt = 'QR Code استعراض ملخص البحث';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.borderRadius = '6px';
    img.style.pointerEvents = 'none';
    img.style.userSelect = 'none';

    img.onerror = function () {
        container.innerHTML =
            '<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' +
            '<rect width="100" height="100" fill="#ffffff"/>' +
            '<rect x="8" y="8" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="15" y="15" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="66" y="8" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="73" y="15" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="8" y="66" width="26" height="26" fill="none" stroke="#0f2942" stroke-width="5"/>' +
            '<rect x="15" y="73" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="42" y="10" width="6" height="8" fill="#0f2942"/>' +
            '<rect x="52" y="16" width="6" height="12" fill="#0f2942"/>' +
            '<rect x="42" y="34" width="16" height="16" fill="#d4af37"/>' +
            '<rect x="10" y="44" width="12" height="6" fill="#0f2942"/>' +
            '<rect x="28" y="48" width="8" height="10" fill="#0f2942"/>' +
            '<rect x="66" y="44" width="10" height="14" fill="#0f2942"/>' +
            '<rect x="82" y="48" width="10" height="20" fill="#0f2942"/>' +
            '<rect x="44" y="62" width="12" height="8" fill="#0f2942"/>' +
            '<rect x="64" y="66" width="12" height="12" fill="#0f2942"/>' +
            '<rect x="82" y="72" width="10" height="20" fill="#0f2942"/>' +
            '<rect x="44" y="80" width="14" height="12" fill="#0f2942"/>' +
            '</svg>';
    };

    container.innerHTML = '';
    container.appendChild(img);
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/pro-2027/sw.js').catch(() => {});
    });
}

document.addEventListener('DOMContentLoaded', renderRealQRCode);

// Fungsi download reusable
export function downloadFileAtUrl(url) {
    fetch(url)
        .then((response) => {
            if (!response.ok) throw new Error('Failed to fetch file');
            return response.blob();
        })
        .then((blob) => {
            const blobUrl = window.URL.createObjectURL(blob);
            const fileName = url.split('/').pop();
            const aTag = document.createElement('a');
            aTag.href = blobUrl;
            aTag.setAttribute('download', fileName);
            document.body.appendChild(aTag);
            aTag.click();
            aTag.remove();
            window.URL.revokeObjectURL(blobUrl);
        })
        .catch((err) => {
            alert('Gagal mengunduh file: ' + err.message);
            console.error(err);
        });
}

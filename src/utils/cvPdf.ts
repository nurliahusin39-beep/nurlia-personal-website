import jsPDF from 'jspdf';

export const CV_IMAGE = '/images/profile/Putih_Netral_Minimalis_Profesional_CV_Resume.png';

export async function buildCvPdf(): Promise<jsPDF> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const doc = new jsPDF({ unit: 'pt', format: 'a4' });
        const pageW = doc.internal.pageSize.getWidth();
        const pageH = doc.internal.pageSize.getHeight();
        const imgRatio = img.width / img.height;
        const pageRatio = pageW / pageH;
        let w, h, x, y;
        if (imgRatio > pageRatio) {
          w = pageW;
          h = pageW / imgRatio;
          x = 0;
          y = (pageH - h) / 2;
        } else {
          h = pageH;
          w = pageH * imgRatio;
          y = 0;
          x = (pageW - w) / 2;
        }
        doc.addImage(img, 'PNG', x, y, w, h, undefined, 'FAST');
        resolve(doc);
      } catch (e) {
        reject(e);
      }
    };
    img.onerror = reject;
    img.src = CV_IMAGE;
  });
}

export async function downloadCvPdf(): Promise<void> {
  try {
    const doc = await buildCvPdf();
    doc.save('CV-Nurlia-A.Md-Kes.pdf');
  } catch (e) {
    console.error('PDF generation failed, falling back to image', e);
    const link = document.createElement('a');
    link.href = CV_IMAGE;
    link.download = 'CV-Nurlia-A.Md-Kes.png';
    link.click();
  }
}

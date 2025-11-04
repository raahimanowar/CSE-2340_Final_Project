// Resume download functionality
function downloadResume() {
    const link = document.createElement('a');
    link.href = 'assets/documents/Raahim Resume.pdf';
    link.download = 'Md_Raahim_Anowar_Resume.pdf';
    link.target = '_blank';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
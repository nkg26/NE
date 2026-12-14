function openPage(link){
//		window.location.href = "https://example.com"; // open in same tab...
//		window.open("https://example.com", "_blank"); // open in new tab
    window.location.href = link;
}

function open_HashLinks(event){
  // चेक करें कि क्लिक किया गया एलिमेंट या उसका पैरेंट '#vegetablestore' लिंक है या नहीं
  let link = event.target.closest('a[href="#visit-store"]'); 
  if (link) {openPage(''); return; }
    
    const A = 'https://nkg26.github.io/NE/';
    
    if (link = event.target.closest('a[href="#show-wm"]')))     openPage(A + 'wm.html'); 
    if (link = event.target.closest('a[href="#show-ka"]')))     openPage(A + 'ka.html'); 
    if (link = event.target.closest('a[href="#show-ref"]'))     openPage(A + 'ref.html');
    if (link = event.target.closest('a[href="#show-ac"]'))      openPage(A + 'ac.html'); 
    if (link = event.target.closest('a[href="#show-finance"]')) openPage(A + 'resources/bajaj-finanace.html'); 
    if (link = event.target.closest('a[href="#webp"]'))         openPage('https://nkg26.github.io/ifb/webp.html'); 

    if(!link) return;
  
    //alert(event.target);
    // यदि आप डिफ़ॉल्ट जंप रोककर खुद स्क्रिप्ट से हैंडल करना चाहते हैं:
    //event.preventDefault();
}

/*
// Close mobile menu when clicking a link
      document.querySelectorAll('.nav-links a').forEach(link => {
          link.addEventListener('click', () => {
              if (window.innerWidth <= 820) {
                  navLinks.classList.remove('open');
              }
          });
      });
*/




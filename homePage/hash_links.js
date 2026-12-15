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
    
    if (link = event.target.closest('a[href="#show-wm"]'))      openPage(A + 'wm.html'); 
    if (link = event.target.closest('a[href="#show-ka"]'))      openPage(A + 'ka.html'); 
    if (link = event.target.closest('a[href="#show-ref"]'))     openPage(A + 'ref.html');
    if (link = event.target.closest('a[href="#show-ac"]'))      openPage(A + 'ac.html'); 
    if (link = event.target.closest('a[href="#show-finance"]')) openPage(A + 'res/html/finance.html'); 
    if (link = event.target.closest('a[href="#webp"]'))         openPage('https://nkg26.github.io/ifb/webp.html'); 
    if (link = event.target.closest('a[href="#about-us"]'))     openPage('#'); 
    if (link = event.target.closest('a[href="#contact-us"]'))   openPage('#'); 
    if (link = event.target.closest('a[href="#planogram"]'))    openPage('#'); 
    if (link = event.target.closest('a[href="#categories"]'))   openPage('#'); 
    if (link = event.target.closest('a[href="#visit-store"]'))  openPage('#'); 


    if (link = event.target.closest('a[href="#whatsapp"]'))          openPage('https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises.'); 
    if (link = event.target.closest('a[href="#whatsapp-offer"]'))    openPage('https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20want%20to%20know%20store%20offers.'); 
    if (link = event.target.closest('a[href="#google-map"]'))        openPage('https://www.google.com/maps?q=Nitin+Enterprises+Dadri+Road+Badhra+127308'); 
    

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




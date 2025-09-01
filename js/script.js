window.onload = function(){
    // WHEN SCROLLING CHANGE BACKGROUND OF NAV
    let nav = document.querySelector('nav');
    window.onscroll = function(){
        if(scrollY >= 50){
            nav.classList.add('active');
        }else{
            nav.classList.remove('active');
        }
        // SCROLL BUTTON
        let button_scroll = document.querySelector('.btn.scroll_btn');
        if(window.scrollY > 400){
            button_scroll.style.display = 'block';
        }else{
            button_scroll.style.display = 'none';
        }
        button_scroll.onclick = function(){
            window.scrollTo({
                top : 0,
                left : 0,
                behavior : 'smooth'
            });
        }
    }
    // TOGGLE ASIDE MENU
    let toggle_menu = document.querySelector('nav .toggle_menu');
    toggle_menu.onclick = function(){
        let aside_menu = document.querySelector('aside');
        aside_menu.classList.toggle('active');
    }
    let toggle_close = document.querySelector('aside .toggle_close');
    toggle_close.onclick = function(){
        let aside_menu = document.querySelector('aside');
        aside_menu.classList.toggle('active');
    }
    // SHOW WORD BY WORD & LETTER BY LETTER
    let name_header = document.querySelector('header .moving_heading');
    let names_header_tab = ["designer.","developer.","consulting.","content writer.","technicien","developer.","freelancer",'instructor',"model","photographer","politician"];
    let new_name_header = '';

    let index_letter = 0;
    let current_word = 0;
    function show_letter_by_letter(){
        if(name_header){
            if(index_letter < names_header_tab[current_word].length){ // show this word letter by letter 
                name_header.textContent += names_header_tab[current_word][index_letter];
                index_letter++; 
                setTimeout(show_letter_by_letter,350);
            }else{ // show next word
                if(current_word < names_header_tab.length - 1){
                    current_word++;
                    index_letter = 0;
                    name_header.textContent = "";
                    setTimeout(show_letter_by_letter,350);
                }else{ // Repeat function when all words is showing
                    current_word = 0;
                    index_letter = 0;
                    name_header.textContent = "";
                    setTimeout(show_letter_by_letter,350);
                }
            }
        }
    }
    show_letter_by_letter();



    // FAQ (WHEN CLICKING A HEADING SHOWW ITS INFO)
    let faq_heading = document.querySelectorAll('.faq .body .item h5');
    faq_heading.forEach((element,index) => {
        element.onclick = function(){
            this.classList.toggle('active');
            this.parentElement.children[1].classList.toggle('active');
        }
    });



    // SLICK SLIDER
    
    $('.slider').slick({
    dots: true,
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
        {
        breakpoint: 1024,
        settings: {
            slidesToShow: 3,
            slidesToScroll: 3,
            infinite: true,
            dots: true
        }
        },
        {
        breakpoint: 600,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 2
        }
        },
        {
        breakpoint: 480,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1
        }
        }
        // You can unslick at a given breakpoint now by adding:
        // settings: "unslick"
        // instead of a settings object
    ]
    });
    
}
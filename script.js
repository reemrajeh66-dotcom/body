document.addEventListener('DOMContentLoaded', () => {

    /* ---------------------------
       إظهار/إخفاء الأقسام
    ---------------------------- */
    const contentSections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.nav-link');

    // إخفاء جميع الأقسام إلا الرئيسية
    contentSections.forEach(section => {
        section.style.display = section.id === 'home' ? 'block' : 'none';
    });

    // عند الضغط على أي رابط
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');

            // إخفاء كل الأقسام
            contentSections.forEach(section => section.style.display = 'none');

            // إظهار القسم المستهدف
            const targetSection = document.getElementById(targetId);
            if(targetSection) {
                targetSection.style.display = 'block';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });


    /* ---------------------------
       اختبار الصور (من أنا؟)
    ---------------------------- */
    const correctAnswer = "lung";
    const quizResult = document.getElementById("quizResult");
    const successSound = new Audio('/Users/reemalbogami/Desktop/html/success.mp3');
    const errorSound = new Audio('/Users/reemalbogami/Desktop/html/error.mp3');

    document.querySelectorAll(".image-choices img").forEach(img => {
        img.addEventListener("click", function() {
            const answer = this.getAttribute("data-answer");
            if(answer === correctAnswer) {
                quizResult.textContent = "إجابة صحيحة! أحسنت🎉";
                quizResult.style.color = "green";
                successSound.play();
            } else {
                quizResult.textContent = "إجابة خاطئة، حاول مرة أخرى.";
                quizResult.style.color = "red";
                errorSound.play();
            }
        });
    });


    /* ---------------------------
       السحب والإفلات
    ---------------------------- */
    const draggableItems = document.querySelectorAll('.draggable-item');
    const dropZone = document.getElementById('drop-zone-heart');
    const dragResult = document.getElementById('dragResult');

    draggableItems.forEach(item => {
        item.addEventListener('dragstart', e => {
            e.dataTransfer.setData('text/plain', e.target.id);
        });
    });

    dropZone.addEventListener('dragover', e => {
        e.preventDefault();
        dropZone.style.background = "#d4edda";
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.background = "";
    });

    dropZone.addEventListener('drop', e => {
        e.preventDefault();
        dropZone.style.background = "";

        const id = e.dataTransfer.getData('text/plain');

        if(id === "drag-heart") {
            dragResult.textContent = "أحسنت! القلب هو المسؤول عن ضخ الدم ❤️";
            dragResult.style.color = "green";
            successSound.play();
        } else {
            dragResult.textContent = "خطأ! جرّب مرة أخرى ❌";
            dragResult.style.color = "red";
            errorSound.play();
        }
    });

});

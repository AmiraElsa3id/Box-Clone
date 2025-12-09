
         const container = document.getElementById('boxContainer');

        function addClickListener(box) {
            box.addEventListener('click', function() {
                // Disable the clicked box
                this.classList.remove('clickable');
                this.classList.add('disabled');
                
                // Create a clone
                const clone = this.cloneNode(true);
                clone.classList.remove('disabled');
                clone.classList.add('clickable');
                
                // Add clone to the end
                container.appendChild(clone);
                
                // Add click listener to the new clone
                addClickListener(clone);
            }, { once: true });
        }

        // Select each box and add event listener
        const box1 = document.querySelector('.box1');
        const box2 = document.querySelector('.box2');
        const box3 = document.querySelector('.box3');

        addClickListener(box1);
        addClickListener(box2);
        addClickListener(box3);
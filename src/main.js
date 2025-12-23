import './style.css';


let currPage = 1;
const steps = document.querySelectorAll('[data-step]');
const pages = document.querySelectorAll('[data-page]');
const goBackBtn = document.querySelectorAll('.go-back');
const nextStepBtn = document.querySelectorAll('.next-step');
const confirmBtn = document.querySelectorAll('.confirm');
const plansMonthly = document.querySelectorAll('.plan-monthly');
const plansYearly = document.querySelectorAll('.plan-yearly');
const switchBtn = document.getElementById('switchContainer');
const switchInput = switchBtn.querySelector('input[type="checkbox"]')
const aTags = document.querySelectorAll('a');
const planSelection = document.querySelectorAll('input[name="plan"]');
const addOns = document.querySelectorAll('.addon');

let formData = {
    plan : "Arcade",
    duration : "monthly",
    price : 9,
    addons : []
}

const pricing = {
    monthly : {Arcade : 9, Advanced : 12, Pro : 15, online : 1, storage : 2, profile:2},
    yearly : {Arcade : 90, Advanced : 120, Pro : 150, online : 10, storage : 20, profile:20}
}



aTags.forEach(a => {
    a.addEventListener('click', (e) => e.preventDefault());
});

function render(){
    steps.forEach(s => {
        const isCurr = Number(s.dataset.step) === currPage; 
        const highlight = s.querySelector('a');  
        if(highlight){
            highlight.classList.toggle('bg-lightblue', isCurr);
            highlight.classList.toggle('text-marine', isCurr);
            highlight.classList.toggle('text-white', !isCurr);
            highlight.classList.toggle('border-white', !isCurr);
        }
    })

    pages.forEach(p => {
        const isPage = Number(p.dataset.page) ===currPage;
        p.classList.toggle('hidden', !isPage);
        p.classList.toggle('flex', isPage);
    })

    goBackBtn.forEach(b => {
        if(currPage===1 || currPage===5){
            b.classList.add('invisible');
        }
        else {
            b.classList.remove('invisible');
        }
    })

    nextStepBtn.forEach(b => {
        b.classList.toggle('hidden',currPage>=4);
    })

    confirmBtn.forEach(b => {
        b.classList.toggle('hidden', currPage!==4);
    })

    if(currPage===4){
        updateSummary();
    }
}

// function changeStep(e){
//     e.preventDefault();
//     currPage = Number(e.currentTarget.dataset.step);
//     render();
// }

// steps.forEach(s => {
//     s.addEventListener('click', changeStep);
// })

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidTel(tel) {
    return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(tel);
}

function validateInputs(){
    const errorsSpan = document.querySelectorAll('.err');
    const inputs = document.querySelectorAll('#page-content-1 input');
    let isVal = true;

    inputs.forEach(i => {
        const parent = i.parentElement;

        const reqMsg = parent.querySelector('span:not(.err)');
        const invalidMsg = parent.querySelector('span.err');

        [reqMsg, invalidMsg].forEach(s => s?.classList.add('hidden'));
        i.classList.remove('border-strawberry');

        if(i.value.trim() === ""){
            isVal = false;
            reqMsg.classList.remove('hidden');
            i.classList.add('border-strawberry');
        }
        else {
            if(i.type === "email" && !isValidEmail(i.value)){
                isVal = false;
                invalidMsg.classList.remove('hidden');
                i.classList.add('border-strawberry');
            }
            if(i.type === "tel" && !isValidTel(i.value)){
                isVal = false;
                invalidMsg.classList.remove('hidden');
                i.classList.add('border-strawberry');
            }
        }
    });
    return isVal;
}

function nextPage(e){
    e.preventDefault();
    if(currPage ===1){
        const isValidForm= validateInputs();
        if(!isValidForm){
            return;
        }
    }
    
    if(currPage<4){
        currPage++;
        render();
    }
}

function goBackPage(e){
    e.preventDefault();
    if(currPage>1){
        currPage--;
        render();
    }
}

function confirmPage(e){
    e.preventDefault();
    if(currPage === 4){
        currPage++;
        render();
    }
}


nextStepBtn.forEach(b => {
    b.addEventListener('click', nextPage);
});

goBackBtn.forEach(b => {
    b.addEventListener('click', goBackPage);
})

confirmBtn.forEach(b => {
    b.addEventListener('click', confirmPage);
})


function changePlan(e){
    const isYearPlan = switchInput.checked;

    plansMonthly.forEach(p => {
        p.classList.toggle('hidden', isYearPlan);
    })
    plansYearly.forEach(p => {
        p.classList.toggle('hidden', !isYearPlan);
    })
}



function planChanges(e){
    formData.plan = e.target.value;
    formData.price = pricing[formData.duration][formData.plan];
}

function priceChange(e){
    formData.duration = switchInput.checked ? "yearly" : "monthly";
    formData.price = pricing[formData.duration][formData.plan];
}

planSelection.forEach(p => {
    p.addEventListener('click', planChanges);
})

switchBtn.addEventListener('click', changePlan);
switchBtn.addEventListener('click', priceChange);


function addOnChanges(e){
    const addOnId = e.target.id;
    if(e.target.checked){
        if(!formData.addons.includes(addOnId)){
            formData.addons.push(addOnId);  
        } 
    }
    else {
        formData.addons = formData.addons.filter(id => id!==addOnId);
    }
}

addOns.forEach(a => {
    a.addEventListener('change', addOnChanges);
})


function updateSummary(){
    const finishContainer = document.getElementById('finishContainer');
    const short = formData.duration === "monthly" ? "mo" : "yr";
    const textDuration = formData.duration === "monthly" ? "Monthly" : "Yearly";

    let html = `
    <div class="flex justify-between items-center border-b pb-2 border-lightgray">
          <div>
            <p class="text-marine font-bold text-sm">${formData.plan}(${textDuration})</p>
            <a id="change-duration" href="" class="text-coolgray font-semibold text-sm underline decoration-2 hover:text-purplish hover:decoration-purplish">Change</a>
          </div>
          <p class="font-bold text-sm text-marine">$${formData.price}/${short}</p>
    </div>`;

    const addOnNames = {online : "Online service", storage : "Larger Storage", profile : "Customizable profile"};
    let total = formData.price;
    formData.addons.forEach(a =>  {
        const addOnPrice = pricing[formData.duration][a];
        total+=addOnPrice;
        html+=`
        <div class="flex justify-between items-center">
          <div>
            <p class="text-coolgray text-sm font-semibold">${addOnNames[a]}</p>
          </div>
          <p class="text-marine text-xs font-semibold">+$${addOnPrice}/${short}</p>
        </div>`
    });

    finishContainer.innerHTML = html;
    document.getElementById('change-duration').addEventListener('click',summaryChange);
    getTotalSummary(total, short);
}


function getTotalSummary(total, short) {
    const totalId = document.getElementById('total');
    const totalPrice = document.getElementById('totalPrice');
    const durationText = formData.duration === "monthly" ? "month" : "year";
    totalId.innerText = `Total (per ${durationText})`;
    totalPrice.innerText = `$${total}/${short}`;
}


function summaryChange(e){
    e.preventDefault();

    formData.duration = formData.duration === "monthly" ? "yearly" : "monthly";
    formData.price = pricing[formData.duration][formData.plan];
    if(switchBtn){
        switchBtn.checked = (formData.duration === "yearly");
    }
    updateSummary();                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
}

render();
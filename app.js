// 결과값 초기화
let result = 0;


// 버튼객체 초기화
const minus_button = document.getElementById('minus');
const plus_button = document.getElementById("plus");
const count_value = document.getElementById("result");
const message = document.getElementById("message");

//새로고침해도 기존값이 보이게하기 (localStorage)

const saved = localStorage.getItem('result') ? parseInt(localStorage.getItem('result')) : 0;
result = saved;
;

//범위를 정할꺼야 상수를 통해 값만 바로 바꿀수 있게 설정
const MIN_COUNT = -1;
const MAX_COUNT = 5;

 

//버튼 비활성화 & 툴팁 & localstorage에 저장된 값이 보이게 하기

function updateButtons() {
  minus_button.disabled = (result === MIN_COUNT);
  plus_button.disabled  = (result === MAX_COUNT);
   if (result === MAX_COUNT) {
    message.textContent = `${MAX_COUNT} 까지입니다.`;
  } else if (result === MIN_COUNT) {
    message.textContent = `${MIN_COUNT}까지입니다.`;
  } else {
    message.textContent = "";
  }
 localStorage.setItem('result', result);
 count_value.textContent = result;
}


minus_button.addEventListener('click', ()=> {
  if(result >  MIN_COUNT){
  result = result -1;
  
  updateButtons();
  }

})

plus_button.addEventListener('click', ()=> {
  if(result <  MAX_COUNT){
  result = result +1;
   updateButtons();
  }
  
  })

updateButtons();
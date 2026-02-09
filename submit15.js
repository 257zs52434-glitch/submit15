'use strict';
const userNameInput = document.getElementById('user-name');
const assessmentButton = document.getElementById('assessment');
const resultDivision = document.getElementById('result-area');
const tweetDivision = document.getElementById('tweet-area');

assessmentButton.addEventListener(
  'click',
  () => {
    const userName = userNameInput.value;
    if (userName.length === 0) {
      return;
    }

    while (resultDivision.firstChild) {
      resultDivision.removeChild(resultDivision.firstChild);
    }
    while (tweetDivision.firstChild) {
      tweetDivision.removeChild(tweetDivision.firstChild);
    }
    const header = document.createElement('h3');
    header.innerText = '診断結果';
    resultDivision.appendChild(header);

    const paragraph =document.createElement('p');
    const result = assessment(userName);
    paragraph.innerText = result;
    resultDivision.appendChild(paragraph);

    tweetDivision.innerText = '';
    const anchor = document.createElement('a');
    const hrefValue = 
    'https://twitter.com/intent/tweet?button_hashtag=' +
    encodeURIComponent('あなたの適正ジョブ') +
    '&ref_src=twsrc%5Etfw';

    anchor.setAttribute('href', hrefValue);
    anchor.setAttribute('class', 'twitter-hashtag-button');
    anchor.setAttribute('data-text', result);
    anchor.innerText = 'Tweet #あなたの適正ジョブ';

    tweetDivision.appendChild(anchor);

    const script =document.createElement('script');
    script.setAttribute('src', "https://platform.twitter.com/widgets.js")

    tweetDivision.appendChild(script);
  }
);

userNameInput.addEventListener(
  'keydown',
  (event) => {
    if (event.code === 'Enter') {
      assessmentButton.dispatchEvent(new Event('click'));
    }
  }
)
// assessment.js の上の方にある answers の中身をこれに変える

const answers = [
  '###userName###の適正ジョブは「勇者」です！みんなを引っ張るリーダーシップがあります。',
  '###userName###の適正ジョブは「魔法使い」です！知的な戦略で問題を解決します。',
  '###userName###の適正ジョブは「武闘家」です！考えるより先に体が動くタイプです。',
  '###userName###の適正ジョブは「僧侶」です！周りを癒やす優しさを持っています。',
  '###userName###の適正ジョブは「盗賊」です！素早い判断力と器用さを持っています。',
  '###userName###の適正ジョブは「商人」です！お金の計算が得意で、世渡り上手です。',
  '###userName###の適正ジョブは「遊び人」です！いるだけで周りを笑顔にする才能があります。',
  '###userName###の適正ジョブは「賢者」です！あらゆる知識を吸収する探究心があります。',
  '###userName###の適正ジョブは「暗黒騎士」です！独自の美学を持ち、我が道を行きます。',
  '###userName###の適正ジョブは「村人A」です！平和を愛する一般人です。'
];

/**
 * 名前の文字列を渡すと診断結果を返す関数
 * @param {string} userName ユーザの名前
 * @return {string} 診断結果
 */
function assessment(userName) {
  let sumOfCharCode = 0;
  for (let i=0; i<userName.length; i++) {
    sumOfCharCode += userName.charCodeAt(i);
  }

  const index = sumOfCharCode % answers.length;
  let result = answers[index];
  result = result.replaceAll('###userName###', userName)
  return result;
}
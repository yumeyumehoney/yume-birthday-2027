// 夢川夢ちゃん お誕生日企画サイト
// 2027年2月5日までのカウントダウン。当日になったら特設サイトへのボタンに切り替え

const birthday = new Date("2027-02-05T00:00:00+09:00");
const today = new Date();
const diffMs = birthday - today;
const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

const el = document.getElementById("countdown-days");
if (el) {
  if (diffDays > 0) {
    el.textContent = diffDays;
  } else {
    const box = document.querySelector(".countdown");
    if (box) {
      box.innerHTML =
        '<a class="museum-button" href="https://yumeyumehoney.github.io/yume-birthday-museum-2027/">お誕生日特設サイトはこちら★</a>';
    }
  }
}

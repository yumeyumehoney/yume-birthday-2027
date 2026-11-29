// 夢川夢ちゃん お誕生日企画サイト
// 2027年2月5日までのカウントダウン

const birthday = new Date("2027-02-05T00:00:00+09:00");
const today = new Date();
const diffMs = birthday - today;
const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

const el = document.getElementById("countdown-days");
if (el) {
  el.textContent = diffDays > 0 ? diffDays : 0;
}

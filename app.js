const rooms = [
  ['04', 'Meghdoot Hall', 'MH', '71.3', '884'],
  ['05', 'Kaveri House', 'KH', '68.7', '812'],
  ['06', 'Vindhya Hall', 'VH', '64.2', '745']
];
const rankList = document.querySelector('#rankList');
function renderRanks(period) {
  rankList.innerHTML = rooms.map((room, index) => {
    const boost = period === 'This month' ? (index + 2) * 23 : 0;
    return `<div class="rank-row"><span class="num">${room[0]}</span><span class="mini-avatar">${room[2]}</span><span><strong>${room[1]}</strong><small>${room[3]} eco score</small></span><b>${Number(room[4]) + boost} pts</b></div>`;
  }).join('');
}
renderRanks('This week');
document.querySelectorAll('.tabs button').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.tabs .active').classList.remove('active'); button.classList.add('active'); renderRanks(button.dataset.period);
}));
const toast = document.querySelector('#toast');
function notify(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800); }
document.querySelector('#pledgeButton').addEventListener('click', () => notify('Pledge recorded — welcome to the WattWise movement!'));
let logged = false;
document.querySelector('#logButton').addEventListener('click', event => {
  if (logged) return notify('Today’s energy check-in is already logged.');
  logged = true; document.querySelector('#challengeProgress').textContent = '4'; event.target.textContent = 'Logged ✓'; notify('Energy check-in complete! +25 bonus points earned.');
});

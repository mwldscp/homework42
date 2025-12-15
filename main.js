const currentDate = new Date ();

const myBirthday = new Date (2025, 9, 29, 6, 20);

const januaryDate = new Date (2025, 0, 1);

const currentDateISO = currentDate.toISOString();
const myBirthdayISO = myBirthday.toISOString();
const januaryDateISO = januaryDate.toISOString();
console.log(currentDateISO);
console.log(myBirthdayISO);
console.log(januaryDateISO);

// currentDateISO включает точные минуты и секунды текущего момента.
// так как при создании myBirthdayISO не указываются секунды и при создании januaryDateISO не указывается время вообще, они изначально ссылаются на 00:00:00 по местному часовому поясу.
// Также при преобразовании в UTC время смещается на 6 часов из-за часового пояса и результат в консоли показывает время на 6 часов раньше, при этом JanuaryDateISO показывает предыдущий день и время.
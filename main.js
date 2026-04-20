const date = new Date();
const year = date.getFullYear();
const month = date.getMonth() +1;
const firstDate = new Date(year, month -1, 1);
const firstDay = firstDate.getDay();
const lastDate = new Date (year, month, 0);
const lastDayCount = lastDate.getDate();
const today = new Date();
const todayDate = today.getDate();
const todayMonth = today.getMonth() +1;
const todayYear = today.getFullYear();


let dayCount = 1;
let createHtml = "";



createHtml += "<h1>" + year + "/" + month + "</h1>"
createHtml += "<table>" + "<tr>"

const weeks = ["日", "月", "火", "水", "木", "金", "土"];
for (let i = 0; i < weeks.length; i++) {
    createHtml += "<td>" + weeks[i] + "</td>"
}

createHtml += "</tr>"

for (let n = 0; n < 6; n++) {
    createHtml += "<tr>"

    for (let e = 0; e < 7; e++) {
        if(n === 0 && e < firstDay) {
            createHtml += "<td></td>"
        } else if(dayCount > lastDayCount) {
            createHtml += "<td></td>"
        } else  if (dayCount === todayDate && month === todayMonth && year === todayYear) { 
            createHtml += `<td class = "today" date-date = "${year}-${month}-${dayCount}">${dayCount}</td>`;
            dayCount++;
        } else {
            createHtml += `<td class = "day" date-date = "${year}-${month}-${dayCount}">${dayCount}</td>`;
            dayCount++;
        };
        
        
    };
    createHtml += "<tr>"
};

createHtml += "</table>"

document.querySelector("#calender").innerHTML = createHtml;

console.log(createHtml);

document.querySelectorAll(".day").forEach(day => {
    day.addEventListener("click", () => {
        const dayDate = day.dataset.date;

        selectedDate = date;

        document.querySelector(".selected-date").textContent = date;
        showMemo(date);
    });
});





let data = [];
let barChart, pieChart;

async function loadData(){
    const res = await fetch("data.json");
    data = await res.json();

    populateCategories();
    updateDashboard(data);
}

function populateCategories(){
    const select = document.getElementById("categoryFilter");
    const categories = [...new Set(data.map(d=>d.category))];

    categories.forEach(cat=>{
        const option=document.createElement("option");
        option.value=cat;
        option.textContent=cat;
        select.appendChild(option);
    });
}

document.getElementById("categoryFilter").addEventListener("change",e=>{
    const value=e.target.value;
    const filtered = value==="all" ? data : data.filter(d=>d.category===value);
    updateDashboard(filtered);
});

function updateDashboard(dataset){
    document.getElementById("totalRecords").textContent = dataset.length;

    const avg = dataset.reduce((a,b)=>a+b.value,0)/dataset.length || 0;
    document.getElementById("avgValue").textContent = avg.toFixed(1);

    drawCharts(dataset);
}

function drawCharts(dataset){

    const grouped={};
    dataset.forEach(d=>{
        grouped[d.category]=(grouped[d.category]||0)+d.value;
    });

    const labels=Object.keys(grouped);
    const values=Object.values(grouped);

    if(barChart) barChart.destroy();
    if(pieChart) pieChart.destroy();

    barChart=new Chart(document.getElementById("barChart"),{
        type:"bar",
        data:{
            labels:labels,
            datasets:[{
                label:"Values",
                data:values
            }]
        }
    });

    pieChart=new Chart(document.getElementById("pieChart"),{
        type:"pie",
        data:{
            labels:labels,
            datasets:[{
                data:values
            }]
        }
    });
}

/* Dark Mode */
document.getElementById("themeToggle").onclick=()=>{
    document.body.classList.toggle("dark");
}

loadData();

if (life < 60 && undernourishment > 20) {
  insight = "Low life expectancy is linked to poor nutrition.";
}
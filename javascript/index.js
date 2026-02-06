var  weather = prompt(`Select the weather
    summer
    winter
    autumn
    spring
    rainy`).toLocaleLowerCase();
if(weather==="summer"){
   document.writeln(`<div id="summer image"class="main d-flex align-items-center justify-content-center" style="background: url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VtbWVyJTIwd2FsbHBhcGVyfGVufDB8fDB8fHww) no-repeat center; background-size: cover; height: 100vh;">
        <div class="card" style="width: 18rem; height: 400px;">
  <img style="height: 280px;"   src="https://ik.imgkit.net/3vlqs5axxjf/TAW/ik-seo/uploadedImages/Professional_Development/Business_Features/AllianzSummerTravel_Hero/Where-Americans-Are-Traveling-This-Summer.jpg?tr=w-1008%2Ch-567%2Cfo-auto" class="card-img-top" alt="...">
  <div class="card-body">
    <p class="card-text">Summer afternoon—to me, those have always been the two most beautiful words in the English language</p>
    
  </div>
</div>
    </div>`)
}
else if(weather==="winter"){
    document.writeln(`<div id="winter image"class="main d-flex align-items-center justify-content-center" 
    style="background: url(https://www.saiyah.com.pk/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-21-at-11.53.40-PM-1024x554.jpeg) no-repeat center; background-size: cover; height: 100vh;">
        <div class="card" style="width: 18rem; height: 400px;">
  <img style="height: 280px;"   src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThOQfR_oYcNQn8k3nOvbSNTpHvkQodXc7mDmQmvuEZo02yZNMH49pWll3AGxRavAAtIvI&usqp=CAU" class="card-img-top" alt="...">
  <div class="card-body">
    <p class="card-text">Winter is a season of recovery and preparation.</p>
   
</div>
</div>
</div>`)
}
else if(weather==="spring"){
    document.writeln(`<div id="spring image"class="main d-flex align-items-center justify-content-center" 
    style="background: url(https://www.8newsnow.com/wp-content/uploads/sites/59/2022/03/GettyImages-1130636356.jpg?w=2560&h=1440&crop=1) no-repeat center; background-size: cover; height: 100vh;">
        <div class="card" style="width: 18rem; height: 400px;">
  <img style="height: 280px;"src="https://i.pinimg.com/736x/36/a6/52/36a6529f65aa474c8a8a654380bb61e1.jpg" class="card-img-top" alt="...">
  <div class="card-body">
    <p class="card-text">It is spring again. The earth is like a child that knows poems by heart</p>
  </div>
</div>
</div>
    `)
}
else if(weather==="autumn"){
    document.writeln(`<div id="fall image"class="main d-flex align-items-center justify-content-center" 
    style="background: url(https://cdn.wallpapersafari.com/16/79/SPdYWO.jpg) no-repeat center; background-size: cover; height: 100vh;">
        <div class="card" style="width: 18rem; height: 400px;">
  <img style="height: 280px;"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx6Iki01L_Am-H4XG4JLkbJBaPVk5GchnDNg&s" class="card-img-top" alt="...">
  <div class="card-body">
    <p class="card-text">Sweater weather and pumpkin spice make everything nice!</p>
    
  </div>
</div></div>`)
}
else if(weather==="rainy"){
    document.writeln(`<div id="rainy image"class="main d-flex align-items-center justify-content-center" 
    style="background: url(https://encdn.bd-pratidin.com/public/news_images/2025/08/02/1754123897-14c190fdbb79ce8acbc1e7f176c9c6b6.jpg) no-repeat center; background-size: cover; height: 100vh;">
        <div class="card" style="width: 18rem; height: 400px;">
  <img style="height: 280px;"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUzacOwdV82Ok6obHPeSg8SpviYL7iUwml-Q&s" class="card-img-top" alt="...">
  <div class="card-body">
    <p class="card-text">Let the rain wash away all your worries.</p>
    
  </div>
</div></div>`)
}
else{
    document.writeln(`<h1>Please mention the weather</h1>`)
}

const apikey="7fd8bde228c23268a01126045676c23f"
      const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="

      const searchbox=document.querySelector(".search-box input");
      const searchbtn=document.querySelector(".search-box button");
      const weathericon=document.querySelector(".weather-icon");

      
      async function checkweather(city){
        const response= await fetch(apiurl+city+`&appid=${apikey}`);

        if(response.status==404){
          document.querySelector(".error").style.display="block";
          document.querySelector(".weather").style.display="none";
        }else{
          var data=await response.json();
        

        document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML=Math.round(data.main.temp) +"°C";
        document.querySelector(".humidity").innerHTML=data.main.humidity +"%";
        document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";

        if(data.weather[0].main=="Clouds"){
          weathericon.src="https://cdn-icons-png.flaticon.com/128/6316/6316087.png"
        }      

        if(data.weather[0].main=="Clear"){
          weathericon.src="https://cdn-icons-png.flaticon.com/128/6581/6581533.png"
        } 

        if(data.weather[0].main=="Rain"){
          weathericon.src="https://cdn-icons-png.flaticon.com/128/10271/10271656.png"
        } 
        if(data.weather[0].main=="Drizzle"){
          weathericon.src="https://cdn-icons-png.flaticon.com/128/2720/2720003.png"
        } 
        if(data.weather[0].main=="Mist"){
          weathericon.src="https://cdn-icons-png.flaticon.com/128/2930/2930095.png"
        } 
        if(data.weather[0].main=="Haze"){
          weathericon.src="https://cdn-icons-png.flaticon.com/128/5497/5497205.png"
        } 

        document.querySelector(".weather").style.display="block";
          document.querySelector(".error").style.display="none";

        }
        
        

        
      }
      searchbtn.addEventListener("click",()=>{
        checkweather(searchbox.value);
      })
      

      
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

import "./InfoBox.css";

export default function InfoBox({info}) {
    const INIT_URL = "https://media.istockphoto.com/id/1089026982/photo/image-of-winter-fog-scene-in-delhi-with-india-gate-as-a-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=MQ6ONlYlQ75EzP0d9wX-VTcR_LtAjYXALooBxaCCNcs=";
    
    const HOT_URL = "https://media.istockphoto.com/id/2163514261/photo/boy-drinking-water-from-a-bottle-on-a-sunny-hot-day.jpg?s=612x612&w=0&k=20&c=jj-m92mxK3r7b8KgAPlUa6vq3r22S2iflhmJSTkOT0Y=";
    const COLD_URL = "https://images.unsplash.com/photo-1564314968303-86c5df2b9a4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const RAIN_URL = "https://media.istockphoto.com/id/472784066/photo/monsoon-over-kolkata.jpg?s=612x612&w=0&k=20&c=Y1pr13ov2-qNt03p7JPHV8UZaqNsJt4Vw14dJjc21TE=";

    return(
        <div className="InfoBox">
        <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
        {info.city} {info.humidity > 80 ? <ThunderstormIcon/>: info.temp > 15 ? <WbSunnyIcon/>: <CloudIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <p>Temperature = {info.temp}&deg;C </p>
         <p>Humidity = {info.humidity} </p>
        <p>Min Temp = {info.tempMin}&deg;C </p>
        <p>Max Temp = {info.tempMax}&deg;C </p>
        <p>The weather can be described as <i>{info.weather}</i> feels like {info.feelsLike}&deg;C </p>
        </Typography>
      </CardContent>
    </Card>
            </div>
        </div>
    );
}
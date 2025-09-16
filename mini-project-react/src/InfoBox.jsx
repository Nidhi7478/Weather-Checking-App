import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
function InfoBox({info}){
    
    let url="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZo3NHL9iETmce6I7vdJa-nJHVZgsek70owA&s";
    return(
        <>

 <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image= {url}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
    <div>feelslike:{info.feelslike}</div>
      <div>Weather:{info.Weather}</div>
        <div>temp:{info.temp}</div>
      <div>tempMin:{info.tempMin}</div>
        <div>tempMax:{info.tempMax}</div>
      
      
        
       
        
  
        </Typography>
      </CardContent>
    
    </Card>
        </>
    );


}
export default InfoBox
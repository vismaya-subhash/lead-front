export const tower_details = [
  {
    tower: "AAAA",
    server: "http://120.30.40.11:8080",
   
  },
  {
    tower: "BBBB",
    server: "http://121.160.89.56:8080",
    
  },
  {
    tower: "CCCC",
    server: "http://192.168.1.202:8080",   // laptop IPv4  address
    
  }
];

const new_client_tower="CCCC"

export const getActiveTower=()=>{
   return tower_details.find(t=>t.tower===new_client_tower)
}

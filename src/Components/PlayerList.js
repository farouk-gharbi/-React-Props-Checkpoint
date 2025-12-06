import players from "../players"
import Player from "./Player"

const PlayerList=()=>{
    return(
        <div id="listPlayer">
            {
                players.map((el,i,t)=> <Player key={i} el={el}/>)
            }
        </div>
    )
}

export default PlayerList
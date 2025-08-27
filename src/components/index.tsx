import { useState } from "react"
import { ConnectButton } from "./connectButton"
import { useAccount } from "wagmi"

export const Wrapper=()=>{
    //add a useEffect to get the balance when address is changed and has a string value
    
    const [inputValue,setInputValue]=useState()
    const{address}=useAccount()
    const handleInputChange=(e:any)=>{
        const value=e.target.value
        // validation here


    }

    return <div>
        <ConnectButton />
        <>
        {!!address?(<></>):<></>}
        </>
    </div>
}
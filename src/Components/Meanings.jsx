import React from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Meanings = (props) =>{
    const {word,category,meanings} = props;

    const handleCopyToClipboard = (message) =>{
        navigator.clipboard.writeText(message);
        toast.info("Copied!");
    }

    const CopyToClipboard = () =>{
        return (
            <lord-icon
                src="https://cdn.lordicon.com/pqxdilfs.json"
                trigger="hover"
                colors="outline:#c98895,primary:#ffffff,secondary:#c98895,tertiary:#ffffff"
                stroke="150"
                style={{width:'30px',height:'28px'}}>
            </lord-icon>
        )
    }

    return(
        <div className="d-flex flex-column m-auto meanings w-100">
            {
                word && category === "en" && meanings[0]?.phonetics[0]?.audio && (
                    <audio className="defintions w-100" src={meanings[0]?.phonetics[0]?.audio} controls>
                        Your Browser doesn't support audio element
                    </audio>
                )     
            }
            { word === "" 
            ? <span className="lbl">Start by typing word...</span>
            :( meanings.length!==0 ? meanings.map((singleMeaning)=>{
               return singleMeaning?.meanings.map((mean)=>{
                   let i=0;
                   return mean?.definitions.map((eachDef)=>{
                         return (
                            <div key= {i++} className="d-flex flex-column mt-3 p-2 definitions">
                                <div className="d-flex copy">
                                    <span>{eachDef?.definition}</span>
                                    <span onClick={()=>{handleCopyToClipboard(eachDef?.definition)}} className="clipboard">
                                        <CopyToClipboard/>
                                        <ToastContainer position="bottom-right"/>
                                    </span>
                                </div>
                                <div className="d-flex copy">
                                    {eachDef?.example && <><hr/><span> Example : {eachDef?.example}</span><span onClick={()=>{handleCopyToClipboard(eachDef?.example)}} className="clipboard">
                                        <CopyToClipboard/>
                                        <ToastContainer position="bottom-right"/>
                                    </span></> }
                                </div>
                                <div className="d-flex copy">
                                    {eachDef?.synonyms?.length!==0 && <><span>Synonyms : {eachDef?.synonyms.map((s)=>{
                                        return `${s},`
                                    })}</span><span onClick={()=>{handleCopyToClipboard(eachDef?.synonyms)}} className="clipboard">
                                    <CopyToClipboard/>
                                    <ToastContainer position="bottom-right"/>
                                </span></>}
                                </div>
                            </div>
                         )
                        })
                    })
                }) : <span className="lbl"><i className="fa fa-info-circle" aria-hidden="true"></i> No data found</span>
                
            )}
        </div>
    )
}

export default Meanings
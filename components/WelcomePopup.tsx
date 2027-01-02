"use client";
import Image from "next/image";
import {useEffect,useState} from "react";
export default function WelcomePopup(){
 const [open,setOpen]=useState(false);
 useEffect(()=>{try{if(!sessionStorage.getItem("vaaav-welcome-seen"))setOpen(true)}catch{setOpen(true)}},[]);
 function close(){setOpen(false);try{sessionStorage.setItem("vaaav-welcome-seen","1")}catch{}}
 if(!open)return null;
 return <div className="welcome-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><section className="welcome-modal" role="dialog" aria-modal="true" aria-labelledby="welcome-title"><button className="welcome-close" type="button" onClick={close} aria-label="Close welcome message">×</button><div className="welcome-portraits"><figure><Image src="/images/surabhi-sridhar-sharma.webp" alt="Surabhi Sridhar Sharma" width={480} height={720} priority/><figcaption>Surabhi Sridhar Sharma</figcaption></figure><figure><Image src="/images/subash.webp" alt="Padma Shri Subhash Palekar" width={480} height={720} priority/><figcaption>Padma Shri Subhash Palekar</figcaption></figure></div><div className="welcome-copy"><span className="welcome-eyebrow">WELCOME TO VAAAV NATURAL. FPCL</span><h2 id="welcome-title">Connecting Farmers with Global Opportunities</h2><p>We have come forward as a connecting website for farmers and international importers, bringing product enquiries, sourcing communication and market connections together through VAAAV NATURAL. FPCL.</p><p>We are developing a wider, information-rich website to share our purpose, agricultural knowledge, sourcing approach and product information in greater depth.</p><p className="welcome-telugu">ప్రస్తుతం రైతులకు మరియు అంతర్జాతీయ దిగుమతిదారులకు అనుసంధాన వేదికగా మీ ముందుకు వచ్చాము. మరింత విస్తృతమైన సమాచార వెబ్‌సైట్‌ను నిర్మిస్తున్నాము.</p><button className="welcome-action" type="button" onClick={close}>Continue to Website ↗</button></div></section></div>
}

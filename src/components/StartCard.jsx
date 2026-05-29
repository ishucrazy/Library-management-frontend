import React from 'react';

function StartCard({title,count,image,color}) {
    return (
        <div className="start-card" >
           <h2>{title}</h2>
           <p>Manage your library efficiently and effortlessly.</p>
           <h2>{count}</h2>
           </div>
    );
}

export default StartCard;
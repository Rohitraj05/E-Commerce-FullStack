import React, { useState } from "react";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { ClickAwayListener } from '@mui/material'; // Corrected import

import '../selectDrop/Selectdrop.css';

import { getOpacity } from "@mui/material/styles/createColorScheme";

const Selectdrop = ({ data, placeholder,icon }) => {
    const [isopenselect, setisopenselect] = useState(false);
    const [selectedindex, setselectedindex] = useState(0);
    const [selectedItem, setselectedItem] = useState(placeholder);


// searchicon filter
 const [listdata,setlistdata]=useState(data);
 const [listdata2,setlistdata2]=useState(data);


    const openselect = () => {
        setisopenselect(!isopenselect);
    };

    const closeselect = (index, name) => {
        setselectedindex(index);
        setisopenselect(false);
        setselectedItem(name);
    };


    // filter serarch text

    const filterList=(e)=>{
 const keyword=e.target.value.toLowerCase();
//  console.log(keyword);
const list=listdata2.filter((item)=>{
    return item.toLowerCase().includes(keyword);
})


const list2=list.filter((item,index)=>list.indexOf(item)===index);


 setlistdata(list2);

    }


    return (
        <ClickAwayListener onClickAway={() => setisopenselect(false)}>
            <div className="selectDrop cursor position-relative">

{icon}
                <span className="openselect" onClick={openselect}>{selectedItem.length > 14 ? selectedItem.substring(0, 14) + "..." : selectedItem}
                    <ArrowDropDownIcon className="arrow" />
                </span>

                {isopenselect && (
                    <div className="selectDrop1">
                        <div className="searchfield">
                            <input type="text" placeholder="Search here..." onChange={filterList}/>
                        </div>

                        <ul className="searchReasult">
                            <li
                                key={placeholder}
                                onClick={() => closeselect(0, placeholder)}
                                className={`${selectedindex === 0 ? 'active' : ''}`}
                            >
                                {placeholder}
                            </li>

                            {listdata.map((item, index) => (
                                <li
                                    key={item} // Use item as the key if it is unique
                                    onClick={() => closeselect(index + 1, item)}
                                    className={`${selectedindex === index + 1 ? 'active' : ''}`}
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </ClickAwayListener>
    );
};

export default Selectdrop;

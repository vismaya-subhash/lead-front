import React from 'react'
import { useCallback, useEffect, useRef } from "react";

const useFormNavigation = () => {

  const containerRef = useRef(null);

  const handleKeyDown= useCallback((e)=>{

    if(e.key!=="Tab") return;

    const container=e.currentTarget;

    const focusable=container.querySelectorAll("input,select,button,textarea");

    if(!focusable.length) return;

    const first=focusable[0];
    const last=focusable[focusable.length-1];

    if(!e.shiftKey && document.activeElement===last){  // if the shift key not presses and on last elemt go back to first element
        e.preventDefault();
        first.focus();
    }

    if(e.shiftKey && document.activeElement===first){
        e.preventDefault();
        last.focus();
    }

  },[])

//   return handleKeyDown;
// auto focus first input when page loads
  useEffect(() => {

    if (!containerRef.current) return;

    const firstInput = containerRef.current.querySelector(
      "input, select, textarea"
    );

    firstInput?.focus();

  }, []);

  return { containerRef, handleKeyDown };
};
  


export default useFormNavigation

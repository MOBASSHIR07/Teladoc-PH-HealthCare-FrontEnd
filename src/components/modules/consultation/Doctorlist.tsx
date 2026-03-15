"use client";
import { getDoctors } from '@/app/(commonLayout)/consultation/_actions';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

const Doctorlist = () => {
    const {data} = useQuery({
        queryKey: ['doctors'],
        queryFn: getDoctors
    })

    console.log(data);

    return (
        <div>
            <h1>Doctorlist</h1>
        </div>
    );
};

export default Doctorlist;
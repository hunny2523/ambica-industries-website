import React from 'react';
import img1 from '../../assets/img1.webp'
import img2 from '../../assets/img2.webp'
import img3 from '../../assets/img3.webp'
import img4 from '../../assets/img4.webp'//Import an image for Bandsaws
import Header from '../../components/header/Header';

const Machinery = () => {
    const machineCategories = [
        {
            category: 'CNC Machines',
            machines: [
                {
                    name: 'TL-20 (Lokesh)',
                    count: 2,
                    capacity: 'OD 240 mm dia. between center 275mm.',
                },
                {
                    name: 'DX-100 (Jyoti)',
                    count: 2,
                    capacity: 'OD 100 mm dia. turning length 100 mm.',
                },
                // Add more CNC machines as needed
            ],
            image: img1,
        },
        {
            category: 'VMC Machines',
            machines: [
                {
                    name: 'Vertical Milling Centre: Model VF-3',
                    make: 'Haas',
                    strokes: '(XYZ) 1016 mm x 508 mm x 635 mm',
                    specialAttachment: '4th Axis',
                    tableSize: '1219 mm x 457 mm',
                },
                {
                    name: 'Vertical Milling Centre: DX1050',
                    make: 'JYOTI CNC AUTOMATION PVT. LTD.',
                    strokes: '(XYZ) 1050 mm x 508 mm x 635 mm',
                    specialAttachment: '4th Axis',
                    tableSize: '1250 mm x 457 mm',
                },
                // Add more VMC machines as needed
            ],
            image: img2,
        },
        {
            category: 'Lathes',
            machines: [
                {
                    name: 'Conventional Lathes',
                    count: 8,
                    copyTurning: 'Copy turning facility with Dia: 440 mm',
                },
                // Add more Lathe machines as needed
            ],
            image: img4,
        },
        {
            category: 'Bandsaw',
            machines: [
                {
                    name: 'Bandsaw',
                    count: 2,
                    capacity: 'Multi Cutting Bandsaw: 2 number (OD 300mm)',
                },
                // Add more Bandsaw machines as needed
            ],
            image: img3,
        },
    ];

    return (
        <div className="bg-white">
            <Header heading={"Machinery"} />
            <div className="container mx-auto my-16 ">
                {/* <h1 className="text-3xl font-semibold mb-6 text-center">Machinery Details</h1> */}

                {machineCategories.map((category, index) => (
                    <section key={index} className="mb-12">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-semibold">{category.category}</h2>
                            <img src={category.image} alt={category.category} className="w-48 h-auto" /> {/* Increased image size */}
                        </div>
                        <ul>
                            {category.machines.map((machine, machineIndex) => (
                                <li key={machineIndex} className="mb-4">
                                    <strong>{machine.name}</strong>
                                    <br />
                                    Count: {machine.count}
                                    <br />
                                    {machine.capacity && <>Capacity: {machine.capacity}<br /></>}
                                    {machine.make && <>Make: {machine.make}<br /></>}
                                    {machine.strokes && <>Strokes: {machine.strokes}<br /></>}
                                    {machine.specialAttachment && <>Special Attachment: {machine.specialAttachment}<br /></>}
                                    {machine.tableSize && <>Table Size: {machine.tableSize}<br /></>}
                                    {machine.copyTurning && <>Copy Turning: {machine.copyTurning}<br /></>}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default Machinery;

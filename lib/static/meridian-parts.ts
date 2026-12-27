
type PartInfo = {
  name: string,
  description: string, 
  cost: string, 
  weight: string, 
  manufacturing: string
}

export const partDetails: Map<string, PartInfo> = new Map([
  ["Nosecone", 
    {
      name:"Nosecone", 
      description:"Aerodynamic shell which houses the avionics system.",
      cost:"< £5",
      weight:"TBC",
      manufacturing:"3D printed"
    }
  ],
  ["Base", 
    {
      name:"Base", 
      description:"The base component features fins for passive flight stability. It houses a G-class solid rocket motor.",
      cost:"< £5",
      weight:"TBC",
      manufacturing:"3D printed"
    }
  ],
  ["Tube",
     {
      name:"Body Tube",
       description:"This is a light-weight composite cardboard tube, forming the main body of the rocket.",
       cost:"TBC",
       weight:"TBC",
       manufacturing:"Resin-impregnated cardboard"
      }
  ],
  ["PCB", 
    {
      name:"Avionics System", 
      description:"Fully-custom 2-layer hybrid printed circuit board (PCB). Featuring an IMU, barometer, GPS unit, Raspberry Pi Zero 2W, Li-ion battery (+ voltage converter) and a transceiver paired with a ceramic chip antenna. The board was designed in KiCad.",
      cost:"~ £300",
      weight:"TBC",
      manufacturing:"Designed in-house, fabricated by Cleveland Technologies"
    }
  ],
  ["Shoulder", 
    {
      name:"Shoulder", 
      description:"The shoulder is the attachment point for the circuitry and nosecone, it also couples the parachute shock cord to the rocket. It features two camera attatchment points.",
      cost:"< £5",
      weight:"TBC",
      manufacturing:"3D printed"}
  ],
  ["Camera001", 
    {
      name:"Camera", 
      description:"Camera component connected to the PI Zero 2W microcontroller on the PCB, records live high-resolution footage.",
      cost:"£35",
      weight:"TBC",
      manufacturing:"Purchased Online"}],
]);


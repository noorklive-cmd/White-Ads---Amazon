export type CatalogItem={id:string;title:string;category:string;summary:string;asin:string;url:string;imageUrl?:string;price?:string;priceObservedAt?:string;disclosure:string;status:"draft"|"approved"};
// Empty by design until each US listing and permitted affiliate link is verified.
export const catalog:CatalogItem[]=[];
export const researchCandidates=[
 {category:"PET HOME",title:"Dog entry & mud mat",signal:"Amazon 2026 demand-list signal; third-party sales estimates show established leaders.",status:"Research candidate"},
 {category:"HOME & KITCHEN",title:"Insulated tumbler",signal:"Named in Amazon's 2026 product inspiration; competition needs a fresh review.",status:"Recheck competition"},
 {category:"LIGHTING",title:"Under-cabinet light",signal:"Named in Amazon's 2026 product inspiration; electronics add quality and return risk.",status:"Higher validation cost"}
];

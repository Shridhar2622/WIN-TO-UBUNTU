import {nanoid} from "nanoid"
export function generateRoom(){
    return nanoid(4).toUpperCase();
}
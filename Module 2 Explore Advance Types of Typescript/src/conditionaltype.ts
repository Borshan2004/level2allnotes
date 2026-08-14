// the type that is dependent on the condition

//if one type value is dependent on the another type value is called the condition type


type A = null;
type B = undefined;

type C = A extends number ? true: B extends number ? true :false


type RichPeople = {


    bike:string,
    car :string,
    ship:string,

}


type GenreticCompare<T> = T extends keyof RichPeople? true: false;

//this is only for type 
type answer = GenreticCompare<'bike'>
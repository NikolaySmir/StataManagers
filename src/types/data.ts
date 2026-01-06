export interface Contact {
  id: string;
  address: string;
  birthday: string;
  name: string;
  phone: string;
  photo: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  photo: string;
  contactIds: string[];
}

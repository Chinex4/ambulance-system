import { Admin, Resource, ListGuesser } from "react-admin";
import dataProvider from "./dataProvider";

export default function AdminApp() {
  return (
    <Admin dataProvider={dataProvider}>
      <Resource name="emergencies" list={ListGuesser} />
      <Resource name="ambulances" list={ListGuesser} />
      <Resource name="users" list={ListGuesser} />
    </Admin>
  );
}
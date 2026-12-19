"use client";
import { AddressBook } from "../../_components/AccountKit";

export default function AddressesPage() {
  return (
    <>
      <header className="acw-head"><h1>Addresses</h1><p>The default address is picked first at checkout.</p></header>
      <AddressBook manage />
    </>
  );
}

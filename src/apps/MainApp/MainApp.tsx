import React, { useEffect } from "react";
import "./MainApp.scss";
import { ThemeProvider } from "react-bootstrap";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "src/components/Layout";
import {
  ContactListPage,
  GroupPage,
  ContactPage,
  FavoritListPage,
  GroupListPage,
} from "src/pages";
import { Provider, useDispatch } from "react-redux";
import { store } from "../../redux/store";
import { setContacts } from "../../redux/slices/contactsSlice";
import { setFavoriteContacts } from "../../redux/slices/favoriteContactsSplice";
import { setGroupContacts } from "../../redux/slices/groupContactsSlice";
import { DATA_CONTACT, DATA_GROUP_CONTACT } from "src/__data__";

const MainAppContainer = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setContacts(DATA_CONTACT));
    dispatch(
      setFavoriteContacts([
        DATA_CONTACT[0].id,
        DATA_CONTACT[1].id,
        DATA_CONTACT[2].id,
        DATA_CONTACT[3].id,
      ])
    );
    dispatch(setGroupContacts(DATA_GROUP_CONTACT));
  }, [dispatch]);

  return (
    <ThemeProvider
      breakpoints={["xxxl", "xxl", "xl", "lg", "md", "sm", "xs", "xxs"]}
      minBreakpoint="xxs"
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ContactListPage />} />
            <Route path="contact">
              <Route index element={<ContactListPage />} />
              <Route path=":contactId" element={<ContactPage />} />
            </Route>
            <Route path="groups">
              <Route index element={<GroupListPage />} />
              <Route path=":groupId" element={<GroupPage />} />
            </Route>
            <Route path="favorit" element={<FavoritListPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export const MainApp = () => (
  <Provider store={store}>
    <MainAppContainer />
  </Provider>
);

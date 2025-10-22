/*
	Generated on 17/10/2025 by UI Generator PRICES-IDE
	https://amanah.cs.ui.ac.id/research/ifml-regen
	version 3.9.0
*/
import React from 'react';
import TableAccountPage from './containers/TableAccountPage'
import CreateAccountPage from './containers/CreateAccountPage'
import DetailsAccountPage from './containers/DetailsAccountPage'
import UpdateAccountPage from './containers/UpdateAccountPage'
import DeleteAccountPage from './containers/DeleteAccountPage'

const bankAccountRoutes = [
{ 
	path: "/account",
	element: <TableAccountPage />,
}

	
,
{ 
	path: "/account/create",
	element: <CreateAccountPage />,
}

	
,
{ 
	path: "/account/update/:id_account",
	element: <UpdateAccountPage />,
}

	
,
{ 
	path: "/account/details/:id_account",
	element: <DetailsAccountPage />,
}

	
,
{ 
	path: "/account/delete/:id_account",
	element: <DeleteAccountPage />,
}

	

]

export default bankAccountRoutes

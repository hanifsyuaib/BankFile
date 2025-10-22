/*
	Generated on 17/10/2025 by UI Generator PRICES-IDE
	https://amanah.cs.ui.ac.id/research/ifml-regen
	version 3.9.0
*/
import React from 'react';
import TableOverdraftPage from './containers/TableOverdraftPage'
import CreateOverdraftPage from './containers/CreateOverdraftPage'
import DetailsOverdraftPage from './containers/DetailsOverdraftPage'
import UpdateOverdraftPage from './containers/UpdateOverdraftPage'
import DeleteOverdraftPage from './containers/DeleteOverdraftPage'

const overdraftRoutes = [
{ 
	path: "/overdraft",
	element: <TableOverdraftPage />,
}

	
,
{ 
	path: "/overdraft/create",
	element: <CreateOverdraftPage />,
}

	
,
{ 
	path: "/overdraft/details/:id_account",
	element: <DetailsOverdraftPage />,
}

	
,
{ 
	path: "/overdraft/update/:id_account",
	element: <UpdateOverdraftPage />,
}

	
,
{ 
	path: "/overdraft/delete/:id_account",
	element: <DeleteOverdraftPage />,
}

	

]

export default overdraftRoutes

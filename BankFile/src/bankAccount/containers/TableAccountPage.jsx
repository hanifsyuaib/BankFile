/*
	Generated on 17/10/2025 by UI Generator PRICES-IDE
	https://amanah.cs.ui.ac.id/research/ifml-regen
	version 3.9.0
*/
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useNavigate } from "react-router";
import { useAuth } from '@/commons/auth';
import AccountTable from "../components/AccountTable";

import getListAccount from '../services/getListAccount'
const TableAccountPage = props => {
const { checkPermission } = useAuth();

	const [isLoading, setIsLoading] = useState({
	tableAccount: false,

	});
	const { setTitle } = useContext(HeaderContext);

const [listAccount, setListAccount] = useState()
	
	
	

	useEffect(() => {
		

		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, tableAccount: true}))
				const { data: listAccount } = await getListAccount()
				setListAccount(listAccount.data)
			} finally {
				setIsLoading(prev => ({...prev, tableAccount: false}))
			}
		}
		fetchData()
  	}, [])

	
	useEffect(() => {
		setTitle("Table Account Page")
	}, []);
return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<Layouts.ViewContainerButtonLayout>
			  	<Link to={`/account/create
			  	`}>
			  		<Button className="p-2" variant="primary">
			  		  Create New Account
			  		</Button>
			  	</Link>
			  	
			  	
			
			  </Layouts.ViewContainerButtonLayout>
			</>
		}
	>
<Layouts.ListContainerTableLayout
	title={"Table Account"}
	singularName={"Account"}
	items={[listAccount]}
	isLoading={isLoading.tableAccount}
>
	<AccountTable
		listAccount={listAccount}
		
	/>
</Layouts.ListContainerTableLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default TableAccountPage


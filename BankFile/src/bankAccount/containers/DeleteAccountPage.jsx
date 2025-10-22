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

import DeleteAccount from '../components/DeleteAccount'
import getDeleteAccount from '../services/getDeleteAccount'
const DeleteAccountPage = props => {
const { id_account } = useParams()

	const [isLoading, setIsLoading] = useState({
	deleteAccount: false,

	});
	const { setTitle } = useContext(HeaderContext);

const [deleteAccount, setDeleteAccount] = useState()
useEffect(() => {
	const fetchData = async () => {
		try {
			setIsLoading(prev => ({...prev, deleteAccount: true}))
			const { data: deleteAccount } = await getDeleteAccount({ id_account })
			setDeleteAccount(deleteAccount.data)
		} finally {
			setIsLoading(prev => ({...prev, deleteAccount: false}))
		}
	}
	fetchData()
}, [])

	
	useEffect(() => {
		setTitle("Delete Account Page")
	}, []);
return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<Layouts.ViewContainerButtonLayout>
			  	<Button className="mt-2 sm:mt-0" variant="primary" >Delete</Button>
			  	
			  	
			  	<Link to={`/account
			  	`}>
			  		<Button className="p-2 w-full" variant="primary">
			  		  Back
			  		</Button>
			  	</Link>
			  	
			  	
			
			  </Layouts.ViewContainerButtonLayout>
			</>
		}
	>
<Layouts.DetailContainerLayout
	title={"Delete Account"}
	singularName={"Account"}
	items={{...deleteAccount}}
	isLoading={isLoading.deleteAccount}
	isCorrelatedWithAnotherComponent={false}
>
	<DeleteAccount {...{ data : { ...deleteAccount }}} />
</Layouts.DetailContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default DeleteAccountPage


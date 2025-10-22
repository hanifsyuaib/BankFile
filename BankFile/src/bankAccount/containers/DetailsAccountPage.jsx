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

import DetailsAccount from '../components/DetailsAccount'
import getDetailAccount from '../services/getDetailAccount'
const DetailsAccountPage = props => {
const { id_account } = useParams()

	const [isLoading, setIsLoading] = useState({
	detailsAccount: false,

	});
	const { setTitle } = useContext(HeaderContext);

const [detailAccount, setDetailAccount] = useState()
useEffect(() => {
	const fetchData = async () => {
		try {
			setIsLoading(prev => ({...prev, detailsAccount: true}))
			const { data: detailAccount } = await getDetailAccount({ id_account })
			setDetailAccount(detailAccount.data)
		} finally {
			setIsLoading(prev => ({...prev, detailsAccount: false}))
		}
	}
	fetchData()
}, [])

	
	useEffect(() => {
		setTitle("Details Account Page")
	}, []);
return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<Layouts.ViewContainerButtonLayout>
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
	title={"Details Account"}
	singularName={"Account"}
	items={{...detailAccount}}
	isLoading={isLoading.detailsAccount}
	isCorrelatedWithAnotherComponent={false}
>
	<DetailsAccount {...{ data : { ...detailAccount }}} />
</Layouts.DetailContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default DetailsAccountPage


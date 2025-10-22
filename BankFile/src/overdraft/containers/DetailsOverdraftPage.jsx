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

import DetailsOverdraft from '../components/DetailsOverdraft'
import getDetailsOverdraft from '../services/getDetailsOverdraft'
const DetailsOverdraftPage = props => {
const { id_account } = useParams()

	const [isLoading, setIsLoading] = useState({
	detailsOverdraft: false,

	});
	const { setTitle } = useContext(HeaderContext);

const [detailsOverdraft, setDetailsOverdraft] = useState()
useEffect(() => {
	const fetchData = async () => {
		try {
			setIsLoading(prev => ({...prev, detailsOverdraft: true}))
			const { data: detailsOverdraft } = await getDetailsOverdraft({ id_account })
			setDetailsOverdraft(detailsOverdraft.data)
		} finally {
			setIsLoading(prev => ({...prev, detailsOverdraft: false}))
		}
	}
	fetchData()
}, [])

	
	useEffect(() => {
		setTitle("Details Overdraft Page")
	}, []);
return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<Layouts.ViewContainerButtonLayout>
			  	
			  	
			
			  </Layouts.ViewContainerButtonLayout>
			</>
		}
	>
<Layouts.DetailContainerLayout
	title={"Details Overdraft"}
	singularName={"Overdraft"}
	items={{...detailsOverdraft}}
	isLoading={isLoading.detailsOverdraft}
	isCorrelatedWithAnotherComponent={false}
>
	<DetailsOverdraft {...{ data : { ...detailsOverdraft }}} />
</Layouts.DetailContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default DetailsOverdraftPage


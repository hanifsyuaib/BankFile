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
import { useSearchParams } from "react-router";
import ModifiedFormCreateOverdraft from '../components/ModifiedFormCreateOverdraft'

import getAccountOption from '../services/getAccountOption'
const CreateOverdraftPage = props => {
const [isLoading, setIsLoading] = useState({
	createOverdraft: false,

	});
	const { setTitle } = useContext(HeaderContext);

const [accountOption, setAccountOption] = useState()

useEffect(() => {
    const fetch = async () => {
	  setIsLoading(prev => ({...prev, createOverdraft: true}))
		const { data: accountOptionResponse } = await getAccountOption({  })

	    setAccountOption(accountOptionResponse.data)


	    setIsLoading(prev => ({...prev, createOverdraft: false}))
    }
	fetch()
  }, [])

	
	useEffect(() => {
		setTitle("Create Overdraft Page")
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
<Layouts.FormContainerLayout
		singularName={"Overdraft"}
		isLoading={isLoading.createOverdraft}
	>
		{accountOption ? 
		(<>
		 <ModifiedFormCreateOverdraft
			{...{ 
				accountOption
				}}
		 /> 
		</>)  : (<></>)}
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default CreateOverdraftPage


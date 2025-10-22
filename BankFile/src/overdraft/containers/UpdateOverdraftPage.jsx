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
import AddedFormUpdateOverdraft from '../components/AddedFormUpdateOverdraft'

import getUpdateOverdraft from '../services/getUpdateOverdraft'
const UpdateOverdraftPage = props => {
const { id_account } = useParams()

	const [isLoading, setIsLoading] = useState({
	updateOverdraft: false,

	});
	const { setTitle } = useContext(HeaderContext);

const [updateOverdraft, setUpdateOverdraft] = useState()

useEffect(() => {
    const fetch = async () => {
	  setIsLoading(prev => ({...prev, updateOverdraft: true}))
		const { data: updateOverdraftResponse } = await getUpdateOverdraft({ id_account  })

	    setUpdateOverdraft(updateOverdraftResponse.data)


	    setIsLoading(prev => ({...prev, updateOverdraft: false}))
    }
	fetch()
  }, [])

	
	useEffect(() => {
		setTitle("Update Overdraft Page")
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
		isLoading={isLoading.updateOverdraft}
	>
		{updateOverdraft ? 
		(<>
		 <AddedFormUpdateOverdraft
			{...{ 
				updateOverdraft
				}}
		 /> 
		</>)  : (<></>)}
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default UpdateOverdraftPage


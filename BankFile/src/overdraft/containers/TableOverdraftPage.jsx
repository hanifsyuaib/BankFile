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
import OverdraftTable from "../components/OverdraftTable";

import getListOverdraft from '../services/getListOverdraft'
const TableOverdraftPage = props => {
const { checkPermission } = useAuth();

	const [isLoading, setIsLoading] = useState({
	tableOverdraft: false,

	});
	const { setTitle } = useContext(HeaderContext);

const [listOverdraft, setListOverdraft] = useState()
	
	
	

	useEffect(() => {
		

		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, tableOverdraft: true}))
				const { data: listOverdraft } = await getListOverdraft()
				setListOverdraft(listOverdraft.data)
			} finally {
				setIsLoading(prev => ({...prev, tableOverdraft: false}))
			}
		}
		fetchData()
  	}, [])

	
	useEffect(() => {
		setTitle("Table Overdraft Page")
	}, []);
return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<Layouts.ViewContainerButtonLayout>
			  	<Link to={`/overdraft/create
			  	`}>
			  		<Button className="p-2" variant="primary">
			  		  Create Overdraft
			  		</Button>
			  	</Link>
			  	
			  	
			
			  </Layouts.ViewContainerButtonLayout>
			</>
		}
	>
<Layouts.ListContainerTableLayout
	title={"Table Overdraft"}
	singularName={"Overdraft"}
	items={[listOverdraft]}
	isLoading={isLoading.tableOverdraft}
>
	<OverdraftTable
		listOverdraft={listOverdraft}
		
	/>
</Layouts.ListContainerTableLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default TableOverdraftPage


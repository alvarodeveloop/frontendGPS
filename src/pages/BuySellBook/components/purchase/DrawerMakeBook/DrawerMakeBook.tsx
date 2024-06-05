import CustomButton from '@main/components/Buttons/Button'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { getCurrentDate } from '@main/utils/time'
import React, { useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import { SubmitHandler, useForm } from 'react-hook-form'
import { IDrawerMakeBook, IDrawerMakeBookForm } from './types/DrawerMakeBook'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { MONTH_ARRAY, YEAR_ARRAY } from '@main/utils/constants'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import BookPurchasePdf from '@main/components/Pdf/bookPurchase/BookPurchasePdf'
import { pdf } from '@react-pdf/renderer'

const DrawerMakeBook: React.FC<IDrawerMakeBook> = ({
  toggleDrawer,
  typeOperation,
  isOpenMakeDrawerBook,
  companySelector,
}) => {
  const currentDate = useMemo(() => {
    return getCurrentDate()
  }, [])

  const mainWord = useMemo(() => {
    if (typeOperation === 0) return 'Compras'
    if (typeOperation === 1) return 'Ventas'
    return 'Gastos'
  }, [typeOperation])

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm<IDrawerMakeBookForm>({
    mode: 'onBlur',
    defaultValues: {
      year: currentDate.getFullYear(),
      month: (currentDate.getMonth() + 1).toString().padStart(2, '0'),
    },
  })

  const onSubmitHandler: SubmitHandler<IDrawerMakeBookForm> = async (data) => {
    try {
      //const resultPdf = await buySellBookRoutes.fetchMakeBookData(data)
      console.log(data)

      const blob = await pdf(
        <BookPurchasePdf
          companySelector={companySelector}
          typeOperation={typeOperation}
        />
      ).toBlob()

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'document.pdf'
      link.click()
      link.remove()
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }

  const customToggleDrawer = () => {
    reset()
  }

  return (
    <CustomDrawer
      isOpen={isOpenMakeDrawerBook}
      title={`Libro de  ${mainWord}`}
      toggleDrawer={toggleDrawer}
    >
      <form onSubmit={handleSubmit(onSubmitHandler)}>
        <Row className="">
          <Col xs={12} md={6} lg={6}>
            <SelectInput
              errors={errors}
              label="Año"
              name="year"
              register={register}
              options={YEAR_ARRAY.map((year) => ({
                title: year.toString(),
                value: year,
              }))}
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <SelectInput
              errors={errors}
              label="Mes"
              name="month"
              register={register}
              options={MONTH_ARRAY.map((month) => ({
                title: month,
                value: month,
              }))}
            />
          </Col>
        </Row>
        <Row>
          <Col xs={10} lg={6}>
            <CustomButton
              color="main"
              text="Construir Libro"
              type="submit"
              block
              isDisabled={!isValid || isSubmitting}
              isLoading={isValid && isSubmitting}
            />
          </Col>
          <Col xs={10} lg={6} className="mt-2 mt-lg-0">
            <CustomButton
              color="secondary"
              text="Cancelar"
              type="button"
              block
              onClick={customToggleDrawer}
            />
          </Col>
        </Row>
      </form>
    </CustomDrawer>
  )
}

export default DrawerMakeBook

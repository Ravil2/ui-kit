import { Loading } from '../icons/Loading'
import { SwitchInput, SwitchLabel, SwitchWrapper } from './styles'

interface Props {
  uniqId?: string
  labelFor?: string
  defaultChecked?: boolean
  checked?: boolean
  disabled?: boolean
  loading?: boolean
  size: 'default' | 'small'
  label?: string
  className?: string
}

export const Switch = ({
  size = 'default',
  checked,
  className,
  defaultChecked,
  disabled,
  label,
  labelFor = 'switch',
  loading,
  uniqId = 'switch',
}: Props) => {
  return (
    <div>
      <SwitchWrapper className={className}>
        {label && <div>{label}</div>}
        <>
          <SwitchInput
            disabled={disabled || loading}
            checked={checked}
            defaultChecked={defaultChecked}
            type="checkbox"
            id={uniqId}
            size={size}
            loading={loading}
          />
          <SwitchLabel htmlFor={labelFor}>
            <div>
              <Loading />
            </div>
          </SwitchLabel>
        </>
      </SwitchWrapper>
    </div>
  )
}

import styled, { keyframes } from 'styled-components'
import sizes from '../variables/sizes'
import { colors } from '../variables/colors'
import { Props } from '.'

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`

export const SwitchWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  column-gap: ${sizes.size.sm}px; /* было variables.size.sm */
  position: relative;
`

export const SwitchInput = styled.input.attrs<{
  loading?: boolean
  size: 'default' | 'small'
}>((props: Props) => ({
  size: props.size,
  loading: props.loading,
}))`
  &[type='checkbox'] {
    height: 0;
    width: 0;
    visibility: hidden;
    position: absolute;
  }

  ${(props) => {
    switch (props.size) {
      case 'small': {
        return `& + label {
          width: ${sizes.size.lg}px;
          height: ${sizes.height.xs}px;

          div {
            width: ${sizes.size.sm}px;
            height: ${sizes.size.sm}px;
          }

          &:active div {
            width: ${props.disabled ? sizes.size.sm : sizes.size.size}px;
          }

          svg {
            width: calc(${sizes.size.sm}px - ${sizes.size.xxs}px);
            height: calc(${sizes.size.sm}px - ${sizes.size.xxs}px);
          }
        }
      `
      }
      default: {
        return `& + label {
          width: ${sizes.size.xxl}px;
          height: ${sizes.height.sm}px;

          div {
            width: ${sizes.size.ms}px;
            height: ${sizes.size.ms}px;
          }

          &:active div {
            width: ${props.disabled ? sizes.size.ms : sizes.size.lg}px;
          }

          svg {
            width: calc(${sizes.size.ms}px - ${sizes.size.xxs}px);
            height: calc(${sizes.size.ms}px - ${sizes.size.xxs}px);
          }
        }
      `
      }
    }
  }}

  &:checked + label {
    background: ${colors.brand.primary.colorPrimary.light};
  }
  &:checked + label div {
    transform: translateX(-100%);
    left: calc(100% - ${sizes.size.xxxs}px);
  }

  ${(props) =>
    (props.disabled || props.loading) &&
    `& + label {
      opacity: 0.65;
      cursor: not-allowed;
    }
  `}

  ${(props) =>
    props.loading &&
    `& + label {
      svg {
        display: block;
        fill: ${
          props.checked
            ? colors.brand.primary.colorPrimary.light
            : colors.neutral.backgroundBase.colorBgMask.light
        };
      }
    }
  `}
`

export const SwitchLabel = styled.label`
  cursor: pointer;
  text-indent: -9999px;
  background: ${colors.neutral.backgroundBase.colorBgMask.light};
  display: block;
  border-radius: ${sizes.radius.xxl}px;
  position: relative;

  svg {
    display: none;
    width: calc(${sizes.size.ms}px - ${sizes.size.xxs}px);
    height: calc(${sizes.size.ms}px - ${sizes.size.xxs}px);
    position: absolute;
    top: ${sizes.size.xxxs}px;
    left: ${sizes.size.xxxs}px;
    animation: ${rotate} 1s linear infinite;
  }

  div {
    position: relative;
    top: ${sizes.size.xxxs}px;
    left: ${sizes.size.xxxs}px;
    background: ${colors.base.white};
    border-radius: ${sizes.radius.xxl}px;
    transition: all 0.15s ease;
  }
`

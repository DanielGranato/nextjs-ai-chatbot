'use client'

import type { ChangeEvent, SubmitEvent } from 'react'
import styles from './chat.module.css'
import { IconSend } from "../Icons"

type ChatFormProps = {
    input: string
    handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void
    handleSubmit: (e: SubmitEvent<HTMLFormElement>) => void
}

export const ChatForm = ({ input, handleInputChange, handleSubmit }: ChatFormProps) => {
    return (<form className={styles.form} onSubmit={handleSubmit}>
        <input 
            className={styles.input} 
            placeholder="Digite sua mensagem..."
            required
            onChange={handleInputChange}
            value={input}
        />
        <button  className={styles.btn}>
            <IconSend />
        </button>
    </form>)
}


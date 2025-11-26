import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import string
import random

def get_random_string(length):
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for i in range(length))

driver = webdriver.Chrome()

driver.get("https://knowlo-front-end.vercel.app/login")  # Update the URL to the login page
print("Opened the login page")

try:
    # Wait for the login form to load
    WebDriverWait(driver, 20).until(EC.presence_of_element_located((By.CSS_SELECTOR, "form")))
    print("Login form found")

    def type_with_delay(input_element, text, delay=0.2):
        for char in text:
            input_element.send_keys(char)
            time.sleep(delay)

    # Find the email input field
    email_input = driver.find_element(By.NAME, "email")
    print("Email input found")
    type_with_delay(email_input, "john.doe@example.com")  # Replace with a valid email

    # Find the password input field
    password_input = driver.find_element(By.NAME, "password")
    print("Password input found")
    type_with_delay(password_input, "securePassword123")  # Replace with a valid password

    # Toggle password visibility (optional)
    toggle_password_button = driver.find_element(By.CSS_SELECTOR, "div.mr-3.mt-[2.5%].ml-3.cursor-pointer")
    print("Toggle password button found")
    toggle_password_button.click()  # Click to show the password
    time.sleep(1)
    toggle_password_button.click()  # Click to hide the password again

    # Find and click the login button
    login_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    print("Login button found")
    login_button.click()

    # Wait for the login process to complete
    time.sleep(5)  # Adjust the sleep time as needed

    # Check if login was successful (optional)
    try:
        WebDriverWait(driver, 10).until(EC.url_to_be("https://knowlo-front-end.vercel.app/"))  # Update with the expected URL after login
        print("Login successful, redirected to the home page")
    except:
        print("Login failed or redirection did not occur")

except Exception as e:
    print(f"An error occurred: {e}")

finally:
    time.sleep(10)  # Wait before closing the browser
    driver.quit()  # Close the browser